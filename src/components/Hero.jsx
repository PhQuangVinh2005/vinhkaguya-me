import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';
import { Icon } from './Icon';
import { Typewriter } from './Typewriter';
import { assetMapping } from '../data/portfolioData';

const formatGMTTime = () => {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Ho_Chi_Minh'
  }).format(new Date());
};

export const Hero = () => {
  const { content } = useLanguage();
  const { hero } = content;
  const [gmtTime, setGmtTime] = useState(hero.status.gmtValue);

  useEffect(() => {
    setGmtTime(formatGMTTime());
    const interval = window.setInterval(() => {
      setGmtTime(formatGMTTime());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero-panel" id="home" aria-labelledby="hero-title">
      <div className="hero-visual">
        <div className="hero-banner-shell" aria-hidden="true">
          <AssetImage className="hero-banner-image" assetName={assetMapping.heroBanner} alt="" fetchPriority="high" />
        </div>
      </div>

      <div className="hero-copy">
        <p className="mission-label-small">
          <Icon name="target" size={18} />
          {hero.label}
        </p>

        <Typewriter
          as="h1"
          id="hero-title"
          text={hero.title}
          className="mission-hero__title"
          speed={44}
          startDelay={450}
        />

        <p className="hero-subtitle">{hero.subtitle}</p>
        <p className="hero-domain">{hero.domain}</p>
        <p className="hero-description">{hero.description}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            {hero.primaryCta}
            <Icon name="arrowRight" size={18} />
          </a>
          <a className="button button-ghost" href="#contact">
            {hero.secondaryCta}
            <Icon name="mail" size={17} />
          </a>
        </div>

        <a className="scroll-indicator" href="#about">
          <span />
          {hero.scrollText}
        </a>
      </div>

      <div className="planet" aria-hidden="true">
        <AssetImage assetName={assetMapping.heroPlanet} alt="" className="planet-image planet-1" />
      </div>

      <aside className="status-card" aria-label="Mission status">
        <div className="status-row status-row-online">
          <span className="status-dot" />
          <div>
            <small>{hero.status.onlineLabel}</small>
            <strong>{hero.status.onlineValue}</strong>
          </div>
        </div>
        <span className="status-divider" />
        <div className="status-row">
          <small>{hero.status.locationLabel}</small>
          <strong>{hero.status.locationValue}</strong>
        </div>
        <span className="status-divider" />
        <div className="status-row">
          <small>{hero.status.gmtLabel}</small>
          <strong>{gmtTime}</strong>
        </div>
      </aside>
    </section>
  );
};
