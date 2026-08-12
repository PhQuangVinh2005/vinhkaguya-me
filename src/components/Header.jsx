import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { AssetImage } from './AssetImage';
import { Icon } from './Icon';
import { assetMapping } from '../data/portfolioData';

export const Header = () => {
  const { language, toggleLanguage, content } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const { header, navItems } = content;

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={`${header.brandName} home`}>
        <AssetImage className="brand-logo" assetName={assetMapping.logo} alt="Logo" width={58} height={32} />
        <strong>{header.brandName}</strong>
      </a>

      <nav className={`header-nav ${isOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
        {navItems.map((item, idx) => (
          <a
            key={item.href}
            className={idx === 0 ? 'is-active' : ''}
            href={item.href}
            onClick={() => setIsOpen(false)}
            aria-current={idx === 0 ? 'page' : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <a
          className="download-link"
          href="/PhamQuangVinhResume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download="PhamQuangVinhResume.pdf"
          title={header.downloadCvLabel}
        >
          <Icon name="download" size={16} />
          <span>{header.downloadCvLabel}</span>
        </a>

        <button
          type="button"
          className="language-toggle"
          onClick={toggleLanguage}
          aria-label={language === 'vi' ? 'Switch language to English' : 'Chuyển ngôn ngữ sang Tiếng Việt'}
          title={language === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
        >
          <Icon name="globe" size={16} />
          <span>{language.toUpperCase()}</span>
        </button>

        <button
          className="theme-toggle"
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'light'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleTheme}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
        </button>

        <button
          className="menu-button"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(prev => !prev)}
        >
          <Icon name={isOpen ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  );
};
