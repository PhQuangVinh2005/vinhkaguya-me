import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';
import { Icon } from './Icon';
import { assetMapping } from '../data/portfolioData';

export const Skills = () => {
  const { content } = useLanguage();
  const { skills } = content;

  return (
    <section className="section-frame skills-section" id="skills" aria-labelledby="skills-title">
      <div className="section-title-row">
        <span className="section-kicker" aria-hidden="true" />
        <h2 id="skills-title">{skills.title}</h2>
      </div>

      <div className="skills-grid">
        <div className="skills-orbit">
          <div className="orbit-map">
            <div className="astronaut-visual is-compact" role="img" aria-label="Astronaut PV visual">
              <div className="orbit-ring ring-one" />
              <div className="orbit-ring ring-two" />
              <AssetImage
                assetName={assetMapping.skillsOrbit}
                alt="Astronaut"
                className="astronaut-image"
                loading="lazy"
              />
            </div>

            {skills.orbitSkills.map((skill, idx) => (
              <span key={skill} className={`orbit-node node-${idx + 1}`}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="skill-card-stack">
          {skills.sideSkills.map((skill) => (
            <article key={skill.title} className="skill-card">
              <Icon name={skill.icon} size={28} />
              <strong>{skill.title}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
