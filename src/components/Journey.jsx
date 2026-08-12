import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';

export const Journey = () => {
  const { content } = useLanguage();
  const { journeyTitle, journey } = content;

  return (
    <section className="section-frame journey-section" id="journey" aria-labelledby="journey-title">
      <div className="section-title-row">
        <span className="section-kicker" aria-hidden="true" />
        <h2 id="journey-title">{journeyTitle}</h2>
      </div>

      <div className="journey-track">
        {journey.map((item) => (
          <article key={item.period} className="journey-node">
            <div className="journey-icon">
              <AssetImage
                basePath="/images/icons/"
                assetName={`${item.icon}.png`}
                alt={`${item.title} icon`}
                className="journey-icon-img"
              />
            </div>
            <time>{item.period}</time>
            <h3>{item.title}</h3>
            <strong>{item.role}</strong>
            {item.company ? <span className="journey-company">{item.company}</span> : null}
            <p style={{ whiteSpace: 'pre-line' }}>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
