import { brandIcons } from '@/data/icons';
import { urls } from '@/data/urls';

export type SocialLink = {
  label: string;
  icon: keyof typeof brandIcons;
  href?: string;
  /** 公众号不是外链，点击后弹出微信二维码弹层 */
  kind?: 'wechat';
};

export const socialLinks: SocialLink[] = [
  { label: '博客', icon: 'blog', href: urls.blog },
  { label: 'GitHub', icon: 'github', href: urls.github },
  { label: '掘金', icon: 'juejin', href: urls.juejin },
  { label: 'X', icon: 'x', href: urls.x },
  { label: '公众号', icon: 'wechat', kind: 'wechat' },
];
