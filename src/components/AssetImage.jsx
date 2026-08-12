import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const DEFAULT_BASE_PATH = '/assets/portfolio/';

function resolveAssetUrl(assetName, theme, basePath = DEFAULT_BASE_PATH) {
  if (!assetName) return '';
  if (assetName.startsWith('http://') || assetName.startsWith('https://')) return assetName;
  const base = basePath.endsWith('/') ? basePath : `${basePath}/`;
  const extIdx = assetName.lastIndexOf('.');
  if (extIdx === -1) {
    return theme === 'light' ? `${base}${assetName}-light` : `${base}${assetName}`;
  }
  const name = assetName.slice(0, extIdx);
  const ext = assetName.slice(extIdx);
  return theme === 'light' ? `${base}${name}-light${ext}` : `${base}${name}${ext}`;
}

function resolveFallbackUrl(assetName, basePath = DEFAULT_BASE_PATH) {
  if (!assetName) return '';
  if (assetName.startsWith('http://') || assetName.startsWith('https://')) return assetName;
  const base = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return `${base}${assetName}`;
}

export const AssetImage = ({ assetName, basePath = DEFAULT_BASE_PATH, alt = '', onError, ...props }) => {
  const { theme } = useTheme();
  const themeUrl = resolveAssetUrl(assetName, theme, basePath);
  const fallbackUrl = resolveFallbackUrl(assetName, basePath);
  const [src, setSrc] = useState(themeUrl);

  useEffect(() => {
    setSrc(themeUrl);
  }, [themeUrl]);

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      onError={(e) => {
        if (src !== fallbackUrl) {
          setSrc(fallbackUrl);
        }
        onError?.(e);
      }}
    />
  );
};
