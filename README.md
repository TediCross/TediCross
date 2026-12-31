# TediCross

TediCross is a self-hosted bot that bridges Telegram chats and Discord channels. It relays text, media, replies, edits, and supported deletion events between the services.

You need your own Telegram bot, Discord application, and a host running **Node.js 24.22.3 (LTS), 26.13 or newer**. There is no public TediCross bot.

> [!NOTE]
> Use Node.js 24 LTS for Discord-to-Telegram media uploads for now. Node.js 26 has a known multipart upload issue ([#600](https://github.com/TediCross/TediCross/issues/600)); the Docker build uses Node.js 24 as a temporary workaround.

> [!CAUTION]
> **TediCross 1.0.0 includes breaking changes.** The Node.js minimum, dependencies, and some configuration have changed since 0.x. Review the [configuration guide](docs/guides/configuration.md) and back up your settings and data before upgrading.

> [!WARNING]
> The current 1.0.0 pre-release is still a work in progress and hasn’t had broad testing. Please try it in a separate instance and report bugs or rough edges in [GitHub Issues](https://github.com/TediCross/TediCross/issues). Avoid upgrading your only production instance until the stable release.

## Get started

1. Follow the [installation guide](docs/guides/installation.md).
2. Create `settings.yaml` from [`example.settings.yaml`](example.settings.yaml) and configure your tokens and bridge IDs using the [configuration guide](docs/guides/configuration.md).
3. Start TediCross with `npm start`.

Already using Docker? See [Docker deployment](docs/guides/docker.md). Building or contributing? Start with the [development guide](docs/development/building.md).

## Documentation

- [All guides](docs/README.md)
- [Bridge and topic setup](docs/guides/bridges-and-topics.md)
- [Troubleshooting](docs/guides/troubleshooting.md)

## Community

- [TediCross news on Telegram](https://t.me/TediCross)
- [Support group on Telegram](https://t.me/TediCrossSupport)
- [Support server on Discord](https://discord.gg/MfzGMzy)
- [Report an issue or request a feature](https://github.com/TediCross/TediCross/issues)

## Donations

Cryptocurrency donations are accepted. Donations go to the original creator, not the current maintainer.

- BTC: `1Gzr9ZyvTiFCPKfy2BshuZgUeFLebAfbFU`
- ETH: `0x9449D54C85C8FdB079e74379d93A9C9fe611981A`

## License

TediCross is licensed under the [MIT License](LICENSE).
