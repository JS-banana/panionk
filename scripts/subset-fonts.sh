#!/usr/bin/env bash
# 从站点数据与组件里提取用到的中文及全角标点，裁剪自托管字体子集：
# 1. public/fonts/xiaolai-subset.woff2 — 供网页 next/font/local 加载
# 2. app/og/og-xiaolai.ttf            — 供 app/opengraph-image.tsx（Satori）渲染中文
# 3. app/og/og-excalifont.ttf         — 供 app/opengraph-image.tsx（Satori）渲染拉丁字标与落款
#
# 用法：bash scripts/subset-fonts.sh [/path/to/Xiaolai-Regular.ttf]
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:-${XIAOLAI_TTF:-$ROOT/../lets-do/App/Fonts/Xiaolai-Regular.ttf}}"
EXCALI_WOFF2="$ROOT/public/fonts/excalifont-regular.woff2"
PYFTSUBSET="$(command -v pyftsubset || echo "$HOME/.local/bin/pyftsubset")"
FONTTOOLS="$(command -v fonttools || echo "$HOME/.local/bin/fonttools")"

if [[ ! -f "$SRC" ]]; then
  echo "找不到小赖字体源文件：$SRC" >&2
  echo "请通过参数或 XIAOLAI_TTF 环境变量传入 Xiaolai-Regular.ttf 路径。" >&2
  exit 1
fi

if [[ ! -x "$PYFTSUBSET" || ! -x "$FONTTOOLS" ]]; then
  echo "未找到 fonttools / pyftsubset（请先安装 fonttools + brotli）" >&2
  exit 1
fi

SITE_CHARS="$(
  python3 - "$ROOT" <<'PY'
import glob, re, sys
root = sys.argv[1]
files = (
    glob.glob(f"{root}/data/*.ts")
    + glob.glob(f"{root}/components/panionk/*.tsx")
)
text = []
for path in sorted(files):
    src = open(path, encoding="utf-8").read()
    src = re.sub(r"/\*[\s\S]*?\*/", "", src)
    src = re.sub(r"//.*", "", src)
    text.append(src)
joined = "\n".join(text)
chars = sorted(set(re.findall(r"[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef·—–’‘“”→↗×]", joined)))
print("".join(chars), end="")
PY
)"

OG_CHARS="$(
  python3 - "$ROOT" <<'PY'
import re, sys
root = sys.argv[1]
joined = "\n".join(
    open(f"{root}/data/{name}", encoding="utf-8").read()
    for name in ("site.ts", "hero.ts")
)
joined = re.sub(r"/\*[\s\S]*?\*/", "", joined)
joined = re.sub(r"//.*", "", joined)
chars = sorted(set(re.findall(r"[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef·—–’‘“”]", joined)))
print("".join(chars), end="")
PY
)"

"$PYFTSUBSET" "$SRC" \
  --text="$SITE_CHARS" \
  --flavor=woff2 \
  --layout-features='*' \
  --output-file="$ROOT/public/fonts/xiaolai-subset.woff2"

# Satori 使用 opentype.js，不支持 GSUB lookupType 6（上下文连字替换），OG 专用 TTF 裁掉 GSUB/GPOS
"$PYFTSUBSET" "$SRC" \
  --text="$OG_CHARS" \
  --layout-features='' \
  --drop-tables+=GSUB,GPOS \
  --output-file="$ROOT/app/og/og-xiaolai.ttf"

if [[ -f "$EXCALI_WOFF2" ]]; then
  TMP_EXCALI="$(mktemp -t excalifont-raw).ttf"
  trap 'rm -f "$TMP_EXCALI"' EXIT
  "$FONTTOOLS" ttLib.woff2 decompress -o "$TMP_EXCALI" "$EXCALI_WOFF2"
  "$PYFTSUBSET" "$TMP_EXCALI" \
    --unicodes="U+0020-007E,U+00B7,U+2019" \
    --layout-features='' \
    --drop-tables+=GSUB,GPOS \
    --output-file="$ROOT/app/og/og-excalifont.ttf"
fi

echo "已生成字体子集（网页 ${#SITE_CHARS} 字 / OG ${#OG_CHARS} 字）："
ls -lh "$ROOT/public/fonts/xiaolai-subset.woff2" "$ROOT/app/og/og-xiaolai.ttf" "$ROOT/app/og/og-excalifont.ttf"
