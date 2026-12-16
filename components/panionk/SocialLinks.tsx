'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { brandIcons } from '@/data/icons';
import { socialLinks } from '@/data/social';
import { urls } from '@/data/urls';

const OPEN_WECHAT_EVENT = 'panionk:open-wechat';

function Glyph({ icon, size }: { icon: keyof typeof brandIcons; size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={brandIcons[icon]} fillRule="evenodd" />
    </svg>
  );
}

export function SocialLinks({ variant }: { variant: 'hero' | 'footer' }) {
  const isHero = variant === 'hero';
  const iconSize = isHero ? 15 : 16;

  const openWechat = useCallback((trigger: HTMLButtonElement) => {
    window.dispatchEvent(new CustomEvent<HTMLButtonElement>(OPEN_WECHAT_EVENT, { detail: trigger }));
  }, []);

  return (
    <nav
      className={isHero ? 'social-pills' : 'footer-social'}
      aria-label={isHero ? '个人主页与社交入口' : '页脚社交入口'}
    >
      {socialLinks.map(link =>
        link.kind === 'wechat' ? (
          <button
            key={link.label}
            className={isHero ? 'social-pill' : 'footer-icon'}
            type="button"
            aria-label={link.label}
            onClick={event => openWechat(event.currentTarget)}
          >
            <Glyph icon={link.icon} size={iconSize} />
            {isHero ? <span>{link.label}</span> : <span className="tip">{link.label}</span>}
          </button>
        ) : (
          <a
            key={link.label}
            className={isHero ? 'social-pill' : 'footer-icon'}
            href={link.href}
            target="_blank"
            rel="noopener"
            aria-label={link.label}
          >
            <Glyph icon={link.icon} size={iconSize} />
            {isHero ? <span>{link.label}</span> : <span className="tip">{link.label}</span>}
          </a>
        ),
      )}
    </nav>
  );
}

/**
 * 原生 <dialog> 实现的公众号二维码弹层：
 * 自带顶层渲染、焦点限制与 Esc 关闭；关闭时无论通过按钮、Esc 还是遮罩点击，
 * 都会在 onClose 中把焦点还给触发它的按钮。
 */
export function WechatDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [inWechat, setInWechat] = useState(false);

  useEffect(() => {
    setInWechat(/MicroMessenger/i.test(navigator.userAgent));

    const onOpen = (event: Event) => {
      const dialog = dialogRef.current;
      if (!dialog) return;

      lastTriggerRef.current = (event as CustomEvent<HTMLButtonElement>).detail ?? null;
      if (!dialog.open) {
        dialog.showModal();
      }
      closeButtonRef.current?.focus();
    };

    window.addEventListener(OPEN_WECHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_WECHAT_EVENT, onOpen);
  }, []);

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  const handleClose = useCallback(() => {
    lastTriggerRef.current?.focus();
    lastTriggerRef.current = null;
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="qr-dialog"
      aria-label="公众号二维码"
      onClose={handleClose}
      onClick={event => {
        if (event.target === event.currentTarget) {
          close();
        }
      }}
    >
      <div className="qr-panel">
        <div className="qr-head">
          <span className="qr-title">微信公众号</span>
          <button
            ref={closeButtonRef}
            className="qr-close"
            type="button"
            aria-label="关闭"
            onClick={close}
          >
            ×
          </button>
        </div>
        <div className="qr-frame">
          <Image src={urls.wechat} alt="微信公众号：孙小帅 kk" width={1710} height={624} priority />
        </div>
        <p className="qr-caption">
          {inWechat ? '长按识别二维码，或搜索「孙小帅 kk」' : '扫码或在微信搜索「孙小帅 kk」'}
        </p>
      </div>
    </dialog>
  );
}
