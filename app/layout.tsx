import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import { siteMeta } from '@/data/site';
import { siteJsonLd } from '@/lib/json-ld';
import { siteUrl } from '@/lib/site-url';
import './globals.css';

/**
 * 全部自托管字体，不走 Google CDN（面向大量中国大陆读者）：
 * - Excalifont + 小赖子集：复刻 Excalidraw 的中英手写体配对，用于字标、主张与项目名
 * - IBM Plex Mono 拉丁子集：用于 handle、域名、平台短标与版权信息，与手写体形成精准反差
 */
const excalifont = localFont({
  src: [{ path: '../public/fonts/excalifont-regular.woff2', weight: '400', style: 'normal' }],
  variable: '--font-excali',
  display: 'swap',
});

const xiaolai = localFont({
  src: [{ path: '../public/fonts/xiaolai-subset.woff2', weight: '400', style: 'normal' }],
  variable: '--font-xiaolai',
  display: 'swap',
});

const plexMono = localFont({
  src: [
    { path: '../public/fonts/ibm-plex-mono-latin-400.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/ibm-plex-mono-latin-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  /* 分享图由 app/opengraph-image.tsx 生成，Next 会自动挂到 og:image 与 twitter:image */
  openGraph: {
    type: 'website',
    locale: siteMeta.locale,
    url: '/',
    siteName: siteMeta.name,
    title: siteMeta.title,
    description: siteMeta.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMeta.title,
    description: siteMeta.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="zh-CN"
      className={`${excalifont.variable} ${xiaolai.variable} ${plexMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
        />
        {children}
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            if (window.location.hostname === 'laifuyou.com') {
              const measurementId = 'G-F6T8EHWG03';
              window.dataLayer = window.dataLayer || [];
              window.gtag = function () { window.dataLayer.push(arguments); };
              window.gtag('js', new Date());
              window.gtag('config', measurementId, {
                allow_google_signals: false,
                allow_ad_personalization_signals: false,
              });

              const tag = document.createElement('script');
              tag.async = true;
              tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
              document.head.append(tag);
            }
          `}
        </Script>
      </body>
    </html>
  );
}
