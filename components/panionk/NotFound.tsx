import Link from 'next/link';
import { siteMeta } from '@/data/site';

/** 404 页沿用首页的纸面底与排版角色：手写体标题、系统字说明、等宽字状态码 */
export function NotFound() {
  return (
    <div className="paper-stage">
      <div className="paper-grain" aria-hidden="true" />
      <div className="wrap">
        <main className="not-found">
          <p className="not-found-code">404</p>
          <h1 className="not-found-title">这一页走丢了</h1>
          <p className="not-found-lede">地址可能写错了，或者页面已经搬走。</p>
          <Link className="social-pill not-found-home" href="/">
            ← 回到 {siteMeta.name} 首页
          </Link>
        </main>
      </div>
    </div>
  );
}
