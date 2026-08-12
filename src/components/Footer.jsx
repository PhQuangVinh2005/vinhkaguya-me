import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';
import { Icon } from './Icon';
import { assetMapping } from '../data/portfolioData';

export const Footer = () => {
  const { content } = useLanguage();
  const { footer, navItems, header } = content;

  const quickLinks = [...navItems, { label: header.downloadCvLabel, href: '/Pham-Viet-CV.pdf' }];

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <AssetImage className="brand-logo" assetName={assetMapping.logo} alt="Logo" width={58} height={32} />
        <div>
          <strong>{header.brandName}</strong>
          <p>{footer.brandDescription}</p>
        </div>
      </div>

      <nav className="footer-links" aria-label="Footer quick links">
        <h2>{footer.quickLinksTitle}</h2>
        <div>
          {quickLinks.map((item) => (
            <a key={`${item.label}-${item.href}`} href={item.href}>
              <Icon name="arrowRight" size={13} />
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="mission-status">
        <h2>{footer.missionStatusTitle}</h2>
        <div className="progress-row">
          <span>{footer.missionProgressLabel}</span>
          <strong>{footer.missionProgressValue}</strong>
        </div>
        <div className="progress-bar">
          <span />
        </div>
        <p>{footer.missionDescription}</p>
      </div>

      <p className="copyright">{footer.copyright}</p>
    </footer>
  );
};
