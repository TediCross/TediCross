const assert = require("node:assert/strict");
const { once } = require("node:events");
const http = require("node:http");
const { test } = require("node:test");
const { Telegram } = require("telegraf");

test("Discord URL attachments are fully uploaded to Telegram as multipart data", { timeout: 15000 }, async t => {
	const attachment = Buffer.from([0, 1, 2, 3, 128, 255, 4, 5]);
	let upload;
	const server = http.createServer((req, res) => {
		if (req.url === "/image.jpg") {
			res.writeHead(200, { "Content-Type": "image/jpeg" });
			res.write(attachment.subarray(0, 4));
			res.end(attachment.subarray(4));
			return;
		}

		if (req.method !== "POST" || req.url !== "/bot123:test/sendPhoto") {
			res.writeHead(404).end();
			return;
		}

		const chunks = [];
		req.on("data", chunk => chunks.push(chunk));
		req.on("end", () => {
			upload = {
				contentType: req.headers["content-type"],
				body: Buffer.concat(chunks)
			};
			res.writeHead(200, { "Content-Type": "application/json" });
			res.end(JSON.stringify({ ok: true, result: { message_id: 1 } }));
		});
	});

	server.listen(0, "127.0.0.1");
	t.after(async () => {
		await new Promise(resolve => {
			server.close(resolve);
			server.closeAllConnections();
		});
	});
	await once(server, "listening");
	const baseUrl = `http://127.0.0.1:${server.address().port}`;
	const telegram = new Telegram("123:test", { apiRoot: baseUrl });

	// A stalled multipart stream must fail promptly instead of waiting for Telegraf's upload timeout.
	const result = await telegram.callApi(
		"sendPhoto",
		{ chat_id: 123, photo: { url: `${baseUrl}/image.jpg`, filename: "image.jpg" } },
		{ signal: AbortSignal.timeout(10000) }
	);

	assert.equal(result.message_id, 1);
	assert.ok(upload, "Telegram endpoint must receive the complete request");
	const boundary = /^multipart\/form-data; boundary=(.+)$/.exec(upload.contentType)?.[1];
	assert.ok(boundary, "Request must use multipart/form-data");
	assert.ok(upload.body.includes(Buffer.from('name="chat_id"\r\n\r\n123\r\n')));
	assert.ok(
		upload.body.includes(
			Buffer.concat([Buffer.from('name="photo"; filename="image.jpg"\r\n\r\n'), attachment, Buffer.from("\r\n")])
		)
	);
	assert.ok(upload.body.subarray(-Buffer.byteLength(`--${boundary}--`)).equals(Buffer.from(`--${boundary}--`)));
});
