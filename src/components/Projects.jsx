import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';
import { Icon } from './Icon';
import { assetMapping } from '../data/portfolioData';

export const Projects = () => {
  const { content } = useLanguage();
  const { projectsTitle, projects } = content;

  return (
    <section className="section-frame" id="projects" aria-labelledby="projects-title">
      <div className="section-title-row">
        <span className="section-kicker" aria-hidden="true" />
        <h2 id="projects-title">{projectsTitle}</h2>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <div className={`project-visual project-visual-${project.visual}`} role="img" aria-label={`${project.title} dashboard visual`}>
              <div className="dashboard-topbar">
                <span />
                <span />
                <span />
              </div>
              <div className="dashboard-grid">
                <AssetImage
                  assetName={assetMapping.projects[project.visual]}
                  alt={`${project.title} preview`}
                  className="chart-placeholder"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="project-card-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a className="case-link" href="#contact">
                {project.cta}
                <Icon name="arrowRight" size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
