# Express 部署入口测试

这个项目复现了 Hagop 的启动结构。`package.json` 的 `main` 和 `scripts.start` 都指定 `src/index.js`，只有 `src/app.js` 直接引用 Express。`src/index.js` 设置启动标记后再监听端口，用标记模拟应用初始化。

## 本地运行

```sh
npm ci
npm start
```

在浏览器打开 `http://localhost:3000/`，页面会显示这段 JSON。

```json
{"entry":"src/index.js","bootstrapRan":true}
```

## Vercel 预览验证

将项目目录作为独立 GitHub 仓库导入 Vercel。Framework Preset 选择 Express，Root Directory 使用仓库根目录，Output Directory 和构建命令沿用默认设置。

部署后打开预览地址的 `/`。两个结果都应返回 HTTP 200，可通过响应体区分入口。

| 响应 | 执行情况 |
| --- | --- |
| `{"entry":"src/index.js","bootstrapRan":true}` | 执行了 `src/index.js`，启动标记已设置 |
| `{"entry":"src/app.js","bootstrapRan":false}` | 直接加载了 Express 应用，启动标记未设置 |

安装依赖后即可运行，测试只使用内存中的启动标记。
