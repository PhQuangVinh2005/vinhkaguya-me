import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';
import { assetMapping } from '../data/portfolioData';

export const Certifications = () => {
  const { content } = useLanguage();
  const { certificationsTitle, certifications } = content;

  return (
    <section className="section-frame" id="certifications" aria-labelledby="certifications-title">
      <div className="section-title-row">
        <span className="section-kicker" aria-hidden="true" />
        <h2 id="certifications-title">{certificationsTitle}</h2>
      </div>

      <div className="cert-grid">
        {certifications.map((cert) => (
          <article key={cert.title} className={`cert-card tone-${cert.tone}`}>
            <div className="cert-icon certification-card__visual">
              <AssetImage
                assetName={assetMapping.certifications[cert.assetKey]}
                alt={`${cert.title} badge`}
                className="cert-badge-image certification-card__image"
                loading="lazy"
              />
            </div>
            <div className="certification-card__content">
              <h3 className="certification-card__title">{cert.title}</h3>
              {cert.subtitle ? <p className="certification-card__subtitle">{cert.subtitle}</p> : null}
              <span className="certification-card__source">{cert.source}</span>
              <time className="certification-card__year">{cert.year}</time>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
