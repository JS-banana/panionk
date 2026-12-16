# PANIONK Agent Notes

## Project Purpose

PANIONK is a single-page personal portal for a product-minded developer focused on AI, agents, app building, and public learning.

The site acts as:

- a memorable personal entrance,
- a compact showcase for shipped websites and open-source software tools,
- a clear path to writing, GitHub, Juejin, X, and WeChat.

Do not turn this into a multi-route app unless explicitly requested. The intended experience is one clear, compact scroll from top to bottom.

## Current Direction

Design direction: **light fine-paper desk + Excalidraw-style handwriting + tactile white project cards** (see `docs/adr/0002-paper-card-redesign.md`).

- **Surface**: warm luminous fine-paper background (`#f7f5ef`) with subtle paper grain (`feTurbulence`), a soft top pine-green radial wash (`#1d4d3f`), a top-fading notebook dot-grid, and whisper-light side rails on wide screens (`>= 1180px`). Cards sit on crisp white surfaces (`#ffffff`) with warm hairlines and gentle elevation. Light mode only; no dark mode.
- **Typography (three clear roles, all self-hosted)**:
  - **Handwriting (`Excalifont` + subsetted `Xiaolai`)** — `Panionk` wordmark, Hero motto (with a single hand-drawn pine-green underline beneath 「热爱生活」), section titles (`网站` / `软件工具`), project names, and the footer signoff. Never apply faux bold to Excalifont or Xiaolai.
  - **System Sans** — Hero supporting line, social pill labels, project descriptions, and dialog copy.
  - **IBM Plex Mono (latin subset)** — `@JS-banana`, `AI Builder`, card bottom metadata (domain / `macOS · 开源` etc.), `全部仓库 →`, and the copyright line.
- **Motion**: pure CSS with a unified ease-out curve (`cubic-bezier(0.22, 1, 0.36, 1)`) — staggered hero entrance, hand-drawn motto stroke, crisp card hover lift with per-project subtle accent tint/glow, below-fold staggered card reveal, and native `<dialog>` scale/sheet transition. No idle floating loops, no game-like effects, no animation libraries.

### Anti-generic rules

Hard constraints:

- No `01 / 02 / 03` section numbering, no section item counts (`网站 · 6`), and no all-caps English eyebrows above Chinese headings.
- No default accent colors (avoid Tailwind blue `#2563eb` and neon-on-black). Brand accent is pine green `#1d4d3f`; per-project accent colors appear only on card hover borders and subtle corner glow.
- No mirrored zh/en copy. Write one language per slot and pick the one that carries information.
- Prefer concrete facts over abstract tags: real app icons, plain Chinese sentences, and static factual metadata (website hostname or `platform · 开源`). No volatile metrics (star counts, repo totals, last-updated dates).
- Never use AI-generated app icons or fake product UI screenshots.

## Site Structure

One scrollable page (`max-width: 1080px`), no top navigation:

1. **Hero** — `Panionk` wordmark baseline-paired with `孙小帅 · @JS-banana · AI Builder`, then the motto (with subtle hand-drawn pine-green underline), supporting line, and labeled social pills (`博客`, `GitHub`, `掘金`, `X`, `公众号`). No avatar.
2. **网站** — 3×2 desktop card grid (2 cols tablet, 1 col horizontal cards mobile), each showing the project's icon, handwritten name, concise description, `↗` arrow, and mono hostname.
3. **软件工具** — 4×1 desktop card grid (2×2 tablet, 1 col mobile) with a `全部仓库 →` link in the section header; bottom metadata shows `platform · 开源`.
4. **Footer** — sticky closing bar with the handwritten English signoff, copyright line, and compact social icon row.

The only other page is the static 404 (`app/not-found.tsx` → `components/panionk/NotFound.tsx`, exported as `out/404.html`, `noindex`), which reuses the paper surface with a handwritten heading and a pill link back home. `app/favicon.ico` (16/32/48, rendered from `app/icon.svg`) sits alongside the SVG icon for crawlers such as Baidu that do not read SVG favicons.

Do not list individual blog posts or fetch external feeds at build/runtime; the site is 100% static.

## Site Content & Fonts

All copy and links live in `data/` as TypeScript modules:

- `data/urls.ts` — canonical outbound URLs (GitHub, blog, Juejin, X, WeChat)
- `data/site.ts` — site meta and SEO description
- `data/hero.ts` — role (`AI Builder`), motto, supporting line, and footer signoff
- `data/projects.ts` — project entries, curated order, `iconFit` (`bleed` | `inset` | `seal`), per-project hover `accent`, `platform`, and `projectMetaLabel()`
- `data/social.ts` — social entries rendered in Hero pills and Footer icons
- `data/icons.ts` — inline 24×24 SVG paths (custom article icon for blog + simple-icons brand glyphs)
- `data/sections.ts` — `网站` and `软件工具` section configs

Project icons are real application icons pulled from each project's own repo and stored under `public/assets/projects/`. Icon rendering matches each icon's pixel geometry via `iconFit`:

- `bleed` — full-bleed square/squircle icons cropped to a clean rounded square (`11px` radius)
- `inset` — transparent or padded icons framed inside a warm paper plate (`#f4f1ea`)
- `seal` — square seal marks with an inner frame (e.g. `神佛图鉴`), kept at a subtle `4px` radius so inner corners are never clipped

Self-hosted fonts live in `public/fonts/` (with SIL OFL licenses archived alongside):

- `excalifont-regular.woff2` (full Latin)
- `xiaolai-subset.woff2` (CJK + punctuation subset for page copy)
- `ibm-plex-mono-latin-{400,600}.woff2`

The OpenGraph share image (`app/opengraph-image.tsx`) is generated at build time from `data/` using TTF subsets in `app/og/` (`og-excalifont.ttf`, `og-xiaolai.ttf`, `og-plex.ttf`; `og-plex.ttf` is also used by `app/apple-icon.tsx`).

**Important**: whenever you add or change Chinese characters in `data/` or `components/panionk/`, run `pnpm fonts:subset` (requires `fonttools` / `pyftsubset` + `Xiaolai-Regular.ttf`) to regenerate `public/fonts/xiaolai-subset.woff2` and `app/og/og-xiaolai.ttf`, or new glyphs will fall back to system sans on the page / render blank on the OG card. Satori also requires `display: flex` on any element with more than one child and does not support OpenType GSUB lookupType 6 (handled by `--drop-tables+=GSUB,GPOS` in `scripts/subset-fonts.sh`).

`components/panionk/PanionkSite.tsx` renders everything on the server. Only two client islands exist: `Reveal.tsx` (below-fold scroll reveal) and `SocialLinks.tsx` (Hero/Footer social triggers + native `<dialog>` WeChat QR modal).

## Assets

The generated game-theme PNGs under `public/assets/generated/` are retired and removed. Do not reintroduce them.

Reference demos under `docs/design/demos/` are historical archives only.

## Implementation Constraints

- Sticky footer uses `.wrap` flex column (`min-height: 100dvh`) with `main { flex: 1 }` and honours `env(safe-area-inset-bottom)`. No `position: fixed` elements except the decorative `.paper-grain` texture; modals use native `<dialog>` top-layer `showModal()`.
- Guard hover transforms inside `@media (hover: hover)` so touch screens stay clean; provide `:active` tactile press feedback instead.
- All `<dialog>` open/close states must lock background scroll (`body:has(.qr-dialog[open])`), close via Escape and backdrop click, return focus to the exact trigger button (Hero pill or Footer icon), and display long-press instructions when opened inside WeChat (`MicroMessenger`).
- Do not add runtime dependencies for anything CSS or native HTML can cover.
- Respect `prefers-reduced-motion` for every transition and keyframe animation.
- Never load fonts from Google CDN — a large share of readers are in mainland China.

## Stack And Commands

Stack:

- Next.js 15 (static export)
- React 19
- TypeScript
- Tailwind CSS v4 (imported for preflight reset only; site styles are hand-written in `app/globals.css`)
- Self-hosted Excalifont, Xiaolai subset, and IBM Plex Mono wired via `next/font/local`

Commands:

```bash
pnpm install
pnpm dev
pnpm build          # 静态导出到 out/
pnpm lint
pnpm fonts:subset   # 改动中文文案后重生成小赖与 OG 字体子集
pnpm ship           # 构建并发布到服务器
pnpm rollback       # 回滚到上一个版本
```

Never run `pnpm build` while `pnpm dev` is running — they share `.next` and the build clobbers the dev manifest.

## Deployment

This repo is public. Never commit the origin server's IP address, credential file paths, zone or project identifiers, or anything else that would help someone reach the origin directly — Cloudflare sits in front precisely to keep it unreachable. Refer to the host by its SSH alias only.

The site is a static export served by nginx on the `claw` host, with Cloudflare in front. It is **not** on Vercel any more.

- Releases: `/srv/panionk/releases/<timestamp>/`, with `/srv/panionk/current` symlinked to the live one. `pnpm ship` uploads a new release and flips the symlink atomically, keeping the last 5.
- nginx site config lives at `/etc/nginx/sites-available/laifuyou.com`.
- TLS: Let's Encrypt for `laifuyou.com` + `www.laifuyou.com`, issued over DNS-01 with the certbot Cloudflare plugin, auto-renewing.
- DNS: both records are A records to the host, proxied through Cloudflare. `www` 301-redirects to the apex.
- Security headers live in `/etc/nginx/snippets/panionk-security.conf` and are `include`d in every `location` block.
- The host only accepts traffic on 80/443 from Cloudflare's published ranges (ufw rules tagged `Cloudflare`); `/etc/nginx/conf.d/cloudflare-realip.conf` maps `CF-Connecting-IP` back onto the client address. Refresh both lists together and re-run `certbot renew --dry-run` afterwards.
- Infrastructure credentials (Cloudflare DNS token) live in `.env.local`, which is gitignored. The app itself reads no environment variables at build or runtime.

## Verification

For visual work:

- run `pnpm lint` and `pnpm build` before handoff,
- inspect generated `out/opengraph-image` visually,
- inspect desktop (`1440px`), tablet (`820px`), and mobile (`390px`) layouts and verify all self-hosted fonts and icons load cleanly,
- verify `prefers-reduced-motion` behavior,
- confirm the footer sits at the bottom of a tall viewport and does not overlap content on a short one,
- confirm the native `<dialog>` WeChat overlay opens from both Hero and Footer triggers, locks background scroll, closes on Escape and backdrop click, and returns focus to its exact trigger.

Preserve unrelated dirty worktree changes unless the user asks to include them.

## Agent skills

### Issue tracker

Issues live as markdown under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context — `CONTEXT.md` + `docs/adr/` at repo root. See `docs/agents/domain.md`.
