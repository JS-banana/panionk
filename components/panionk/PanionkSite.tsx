import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Reveal } from '@/components/panionk/Reveal';
import { SocialLinks, WechatDialog } from '@/components/panionk/SocialLinks';
import { heroContent } from '@/data/hero';
import { projectMetaLabel, projects } from '@/data/projects';
import { projectSections, type ProjectSectionConfig } from '@/data/sections';
import { siteMeta } from '@/data/site';
import { urls } from '@/data/urls';

function Hero() {
  const [mottoLead, mottoTail] = heroContent.motto.split('，');

  return (
    <header className="hero">
      <div className="hero-top">
        <h1 className="wordmark">{siteMeta.name}</h1>
        <p className="identity">
          <span>{siteMeta.nameZh}</span>
          <span className="sep" aria-hidden="true">
            ·
          </span>
          <a href={urls.github} target="_blank" rel="noopener">
            {siteMeta.handle}
          </a>
          <span className="sep" aria-hidden="true">
            ·
          </span>
          <span className="role">{heroContent.role}</span>
        </p>
      </div>

      <p className="motto">
        {mottoTail ? (
          <>
            {mottoLead}，
            <span className="motto-accent">
              {mottoTail}
              <svg
                className="motto-stroke"
                viewBox="0 0 132 10"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7.2C32 3.1 84 2.4 130 6.1"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </>
        ) : (
          heroContent.motto
        )}
      </p>

      <p className="lede">{heroContent.lede}</p>

      <SocialLinks variant="hero" />
    </header>
  );
}

function ProjectGroupSection({ section }: { section: ProjectSectionConfig }) {
  const items = projects.filter(project => project.group === section.group);

  return (
    <Reveal id={section.id} className="group-section">
      <div className="head">
        <h2>{section.title}</h2>
        <span className="head-rule" aria-hidden="true" />
        {section.moreLabel && section.moreHref ? (
          <a className="out" href={section.moreHref} target="_blank" rel="noopener">
            {section.moreLabel}
          </a>
        ) : null}
      </div>

      <div className={`cards cards--${section.group}`}>
        {items.map((project, index) => (
          <a
            className="card"
            key={project.name}
            href={project.href}
            target="_blank"
            rel="noopener"
            style={
              {
                '--card-accent': project.accent,
                '--i': index,
              } as CSSProperties
            }
          >
            <div className="card-top">
              <span className={`card-icon card-icon--${project.iconFit}`} aria-hidden="true">
                {project.icon ? (
                  <Image src={project.icon} alt="" width={128} height={128} loading="eager" />
                ) : (
                  project.monogram ?? project.name
                )}
              </span>
              <span className="card-arrow" aria-hidden="true">
                ↗
              </span>
            </div>

            <div className="card-body">
              <span className="card-name">{project.name}</span>
              <span className="card-desc">{project.desc}</span>
            </div>

            <span className="card-meta">{projectMetaLabel(project)}</span>
          </a>
        ))}
      </div>
    </Reveal>
  );
}

export function PanionkSite() {
  return (
    <div className="paper-stage">
      <div className="paper-grain" aria-hidden="true" />
      <div className="wrap">
        <main>
          <Hero />
          {projectSections.map(section => (
            <ProjectGroupSection key={section.id} section={section} />
          ))}
        </main>

        {/* 粘性页脚：内容不满一屏时贴住视口底部，超出时正常跟在后面 */}
        <footer>
          <div className="footer-copy">
            <p className="signoff">{heroContent.signoff}</p>
            <p className="colophon">{`© ${siteMeta.year} ${siteMeta.name} · ${siteMeta.nameZh}`}</p>
          </div>
          <SocialLinks variant="footer" />
        </footer>
      </div>

      <WechatDialog />
    </div>
  );
}
