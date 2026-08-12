import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';
import { Icon } from './Icon';
import { assetMapping } from '../data/portfolioData';

export const About = () => {
  const { content } = useLanguage();
  const { about } = content;

  return (
    <section className="section-frame about-section" id="about" aria-labelledby="about-title">
      <div className="section-title-row">
        <span className="section-kicker" aria-hidden="true" />
        <h2 id="about-title">{about.title}</h2>
      </div>

      <div className="about-grid">
        <div className="identity-scan" role="img" aria-label="Identity scan profile visual">
          <div className="scan-frame">
            <AssetImage
              assetName={assetMapping.identityScan}
              alt="Identity scan profile visual"
              className="profile-image"
              loading="lazy"
            />
            <span className="scan-line" />
          </div>
        </div>

        <div className="about-content">
          <p>{about.description}</p>

          <div className="metrics-grid">
            {about.metrics.map((metric) => (
              <div key={metric.label} className="hud-card metric-tile">
                <Icon name={metric.icon} size={30} />
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>

          <div className="badge-row">
            {about.badges.map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>

          <div className="about-footer">
            <span>
              <Icon name="location" size={18} />
              {about.locationText}
            </span>
            <span>
              <span className="status-dot" />
              {about.availabilityText}
            </span>
            <a
              className="button button-ghost"
              href="/PhamQuangVinhResume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="PhamQuangVinhResume.pdf"
            >
              {about.resumeCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
