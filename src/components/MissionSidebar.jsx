import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';

export const MissionSidebar = () => {
  const { content } = useLanguage();
  const { missionSteps } = content;

  return (
    <aside className="mission-sidebar" aria-label="Mission progress">
      <div className="mission-line" aria-hidden="true" />
      {missionSteps.map((step, idx) => (
        <a key={step.number} className={`mission-step ${idx === 0 ? 'is-active' : ''}`} href={step.href}>
          <span className="mission-number">{step.number}</span>
          <span className="mission-label">{step.label}</span>
          <AssetImage
            basePath="/images/"
            assetName={`${step.icon}.png`}
            alt={`${step.label} icon`}
            className="mission-icon"
          />
        </a>
      ))}
    </aside>
  );
};
