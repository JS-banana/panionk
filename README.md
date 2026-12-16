# Panionk

孙小帅的个人主页，汇集我做的网站和开源软件工具，也是通往博客、GitHub、掘金、X 和公众号的入口。

**在线访问：[laifuyou.com](https://laifuyou.com)**

![laifuyou.com 桌面端首页：Panionk 手写字标和「拥抱技术，热爱生活」标语，下方是网站与软件工具两组项目卡片](docs/readme/home.webp)

## 设计

整站只有一页，从上往下滚完，没有导航。白色项目卡片铺在暖白纸面上；名字和标题用 Excalifont 与小赖手写体，描述用系统字体，域名、平台这类信息用 IBM Plex Mono。

页面完全静态，字体全部自托管，国内访问不依赖 Google Fonts。动效只用 CSS 实现，并会跟随系统的“减少动态效果”设置。设计上的取舍记录在 [ADR 0002](docs/adr/0002-paper-card-redesign.md)。

## 本地运行

项目基于 Next.js 15（静态导出）、React 19 和 TypeScript，需要 Node.js 与 pnpm。

```bash
pnpm install
pnpm dev     # 本地预览
pnpm build   # 静态导出到 out/
```

文案、链接和项目列表都在 [`data/`](data/) 里。改了中文文案后，要运行 `pnpm fonts:subset` 重新裁剪字体子集，否则新增的字在网页上会退回系统字体，在分享图上则显示为空白。这一步需要安装 fonttools（含 brotli），并通过 `XIAOLAI_TTF` 环境变量指定小赖字体源文件。

`pnpm ship` 和 `pnpm rollback` 用于把站点发布到作者自己的服务器或回滚，依赖本机的 SSH 配置，其他人无法使用。
