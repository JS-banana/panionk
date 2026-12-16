export type ProjectGroup = 'website' | 'software';

/**
 * 图标裁切与托底方式（按各项目原图实际像素形态决定）：
 * - bleed：满幅方/圆角方图标，直接裁成统一圆角方块
 * - inset：透明异形或自带留白图标，放在柔和浅纸底块中居中
 * - seal：传统方印（带细内框），保留微圆角避免切掉印框四角
 */
export type ProjectIconFit = 'bleed' | 'inset' | 'seal';

export type Project = {
  name: string;
  /** 一句话，尽量短，展示文案句末不带句号 */
  desc: string;
  href: string;
  group: ProjectGroup;
  schemaType: 'Blog' | 'WebApplication' | 'SoftwareApplication';
  applicationCategory?: string;
  /** 取自项目仓库或线上站点；没有独立图标时显示字符标记 */
  icon: string | null;
  iconFit: ProjectIconFit;
  /** 悬停时用于细边框与极轻底光的项目主色 */
  accent: string;
  /** 软件工具的运行平台，展示为「平台 · 开源」 */
  platform?: string;
  /** 无图标时的文字标记，避免与下方项目名重复 */
  monogram?: string;
};

export const projects: Project[] = [
  {
    name: '个人博客',
    desc: '记录技术思考、AI 实践与日常随笔',
    href: 'https://blog.laifuyou.com',
    group: 'website',
    schemaType: 'Blog',
    icon: '/assets/projects/blog.png',
    iconFit: 'bleed',
    accent: '#3E5B4F',
  },
  {
    name: '好价清单',
    desc: '查软件优惠，对比首期价和续费价',
    href: 'https://deals.laifuyou.com/zh',
    group: 'website',
    schemaType: 'WebApplication',
    applicationCategory: 'ShoppingApplication',
    icon: '/assets/projects/deal-index.png',
    iconFit: 'bleed',
    accent: '#55751D',
  },
  {
    name: '图片工具箱',
    desc: '跑在浏览器里的 OCR 与图片处理工具',
    href: 'https://img.laifuyou.com/',
    group: 'website',
    schemaType: 'WebApplication',
    applicationCategory: 'UtilitiesApplication',
    icon: '/assets/projects/image-tools.png',
    iconFit: 'bleed',
    accent: '#C4791B',
  },
  {
    name: '想法墙',
    desc: '看看大家想要什么，又有谁已经把它做出来了',
    href: 'https://ideas.laifuyou.com/',
    group: 'website',
    schemaType: 'WebApplication',
    applicationCategory: 'SocialNetworkingApplication',
    icon: '/assets/projects/any-ideas.png',
    iconFit: 'inset',
    accent: '#B58612',
  },
  {
    name: 'My Lovely Home',
    desc: '把家搬进浏览器，逛 3D 小家，看空间、智能和网络规划',
    href: 'https://home.laifuyou.com/',
    group: 'website',
    schemaType: 'WebApplication',
    applicationCategory: 'LifestyleApplication',
    icon: '/assets/projects/my-lovely-home.png',
    iconFit: 'bleed',
    accent: '#9B3F24',
  },
  {
    name: '神佛图鉴',
    desc: '逛寺观查神像，十秒认出这是谁、怎么认、为什么供在这儿',
    href: 'https://shenfo.laifuyou.com/',
    group: 'website',
    schemaType: 'WebApplication',
    applicationCategory: 'ReferenceApplication',
    icon: '/assets/projects/shenfo-atlas.png',
    iconFit: 'seal',
    accent: '#9A2B20',
  },
  {
    name: "Let's Do",
    desc: '在 Mac 上随手记待办，按周排进日历',
    href: 'https://github.com/JS-banana/lets-do',
    group: 'software',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    icon: '/assets/projects/lets-do.png',
    iconFit: 'inset',
    accent: '#4D35D2',
    platform: 'macOS',
  },
  {
    name: 'anychat',
    desc: '多 AI 聚合桌面客户端',
    href: 'https://github.com/JS-banana/anychat',
    group: 'software',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'CommunicationApplication',
    icon: '/assets/projects/anychat.png',
    iconFit: 'inset',
    accent: '#287CD4',
    platform: '桌面端',
  },
  {
    name: 'AmberKeeper',
    desc: '本地优先的 AI 对话知识库',
    href: 'https://github.com/JS-banana/AmberKeeper',
    group: 'software',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    icon: '/assets/projects/amberkeeper.png',
    iconFit: 'inset',
    accent: '#C45B0A',
    platform: '桌面端',
  },
  {
    name: 'AGY HUD',
    desc: '在 Antigravity CLI 看上下文和剩余额度',
    href: 'https://github.com/JS-banana/agy-hud',
    group: 'software',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'DeveloperApplication',
    icon: '/assets/projects/agy-hud.png',
    iconFit: 'bleed',
    accent: '#236EC0',
    platform: 'CLI',
  },
];

export function projectMetaLabel(project: Project): string {
  if (project.group === 'website') {
    return new URL(project.href).hostname;
  }

  return project.platform ? `${project.platform} · 开源` : '开源软件';
}
