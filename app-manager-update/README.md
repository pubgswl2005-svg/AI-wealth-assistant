# 应用管家 AppManager 应用内更新托管

`version.json` 是版本清单（应用启动/进工具页时后台拉取，主站 jsDelivr、备用
`raw.githubusercontent.com`），字段：`versionCode` / `versionName` / `size`（APK
字节数）/ `sha256`（APK 的 SHA-256）/ `changelog` / `parts`（jsDelivr 分片地址）
/ `partsAlt`（raw 分片地址）/ `partSizes`（每片 base64 字符数）。

APK 以 base64 分片存在 `apk/` 下（每片约 115KB 文本），因为 GitHub MCP 通道只
支持 UTF-8 文本推送、二进制 APK 无法直推；应用端按 `parts` 顺序下载分片拼回、
base64 解码、SHA-256 校验、验包名/签名/versionCode 后，再经 PackageInstaller
会话覆盖安装（同包名 `com.hippo.appmanager`、同 keystore，不卸载旧版）。

发布新版时：改 `version.json`（versionCode 必须递增，`size`/`sha256`/`parts`/
`partSizes` 与新 APK 一致）并替换 `apk/` 下的分片；旧版应用下次检查即收到推送。

当前版本：v3.8（versionCode 29），2026-12-07。
