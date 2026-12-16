# PANIONK

孙小帅（Panionk）的个人门户网站，静态导出部署于 [laifuyou.com](https://laifuyou.com)。

采用浅色美术纸面 + Excalifont / 小赖手写体 + 纯白产品卡片设计，收录自研网站与开源软件工具。

## Stack

- Next.js 15（Static Export）· React 19 · TypeScript
- Tailwind CSS v4（preflight）+ 手写 CSS（`app/globals.css`）
- 自托管字体：Excalifont、小赖字体子集、IBM Plex Mono（无外部 CDN）

## Content

所有文案、链接与项目配置都在 `data/` 下维护。如果修改了中文展示文案，请同步运行字体子集脚本更新网页与 OG 分享图字形。

## Commands

```bash
pnpm install
pnpm dev            # 本地预览
pnpm lint           # ESLint 检查
pnpm build          # 静态导出到 out/
pnpm fonts:subset   # 重新生成小赖字体与 OG 字体子集（需 fonttools）
pnpm ship           # 构建并发布到服务器
pnpm rollback       # 回滚到上一个版本
```
