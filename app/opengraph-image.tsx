import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { heroContent } from '@/data/hero';
import { projects } from '@/data/projects';
import { siteMeta } from '@/data/site';

export const dynamic = 'force-static';
export const alt = `${siteMeta.name} · ${siteMeta.nameZh}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * 分享图复用站内同一套手写体 + Mono 体系（Satori 需要 TTF 格式）。
 * 改动 data/site.ts 或 data/hero.ts 中的中文后，运行 scripts/subset-fonts.sh 重生成子集。
 */
function font(file: string) {
  return readFileSync(join(process.cwd(), 'app/og', file));
}

function iconDataUri(iconPath: string) {
  const buffer = readFileSync(join(process.cwd(), 'public', iconPath));
  return `data:image/png;base64,${buffer.toString('base64')}`;
}

export default async function OpenGraphImage() {
  const icons = projects.slice(0, 6).map(project => ({
    name: project.name,
    fit: project.iconFit,
    monogram: project.monogram ?? project.name,
    src: project.icon ? iconDataUri(project.icon) : null,
  }));

  const [mottoLead, mottoTail] = heroContent.motto.split('，');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#f7f5ef',
          backgroundImage:
            'radial-gradient(circle at 14% 0%, rgba(29, 77, 63, 0.12), transparent 52%), radial-gradient(circle at 90% 10%, rgba(196, 152, 92, 0.11), transparent 48%)',
          padding: '68px 80px',
          color: '#181816',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: 'Excali', fontSize: 120, lineHeight: 1.04 }}>
              {siteMeta.name}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                fontFamily: 'Plex, Xiaolai',
                fontSize: 24,
                letterSpacing: 1,
                color: '#6e6a62',
              }}
            >
              <span>{`${siteMeta.nameZh} · ${siteMeta.handle} ·`}</span>
              <span style={{ color: '#1d4d3f', fontWeight: 600, marginLeft: 12 }}>
                {heroContent.role}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              marginTop: 42,
              fontFamily: 'Xiaolai',
              fontSize: 54,
              letterSpacing: 1.5,
              color: '#181816',
            }}
          >
            {mottoTail ? (
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span>{`${mottoLead}，`}</span>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
                  <span>{mottoTail}</span>
                  <svg viewBox="0 0 132 10" width={224} height={12} fill="none" style={{ marginTop: 2 }}>
                    <path
                      d="M2 7.2C32 3.1 84 2.4 130 6.1"
                      stroke="#1d4d3f"
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.72"
                    />
                  </svg>
                </div>
              </div>
            ) : (
              heroContent.motto
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {icons.map((icon, index) => {
              const radius = icon.fit === 'seal' ? 6 : 14;
              const isInset = icon.fit === 'inset';
              return (
                <div
                  key={icon.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 64,
                    height: 64,
                    marginLeft: index === 0 ? 0 : 14,
                    borderRadius: radius,
                    border: '1px solid #e5e0d6',
                    background: isInset ? '#ffffff' : '#ffffff',
                    padding: isInset ? 7 : 0,
                    overflow: 'hidden',
                  }}
                >
                  {icon.src ? (
                    <img
                      src={icon.src}
                      alt=""
                      width={isInset ? 48 : 64}
                      height={isInset ? 48 : 64}
                      style={{ objectFit: isInset ? 'contain' : 'cover' }}
                    />
                  ) : (
                    icon.monogram
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ fontFamily: 'Excali', fontSize: 26, color: '#54524c' }}>
            {heroContent.signoff}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Excali', data: font('og-excalifont.ttf'), weight: 400, style: 'normal' },
        { name: 'Xiaolai', data: font('og-xiaolai.ttf'), weight: 400, style: 'normal' },
        { name: 'Plex', data: font('og-plex.ttf'), weight: 600, style: 'normal' },
      ],
    },
  );
}
