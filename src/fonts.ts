import { continueRender, delayRender, staticFile } from 'remotion';

export const FONT_FAMILIES = {
  primary: 'Cormorant Garamond',
  secondary: 'Inter',
} as const;

const FONT_FACE_CSS = [
  `@font-face {
  font-family: '${FONT_FAMILIES.primary}';
  font-style: normal;
  font-weight: 500;
  font-display: block;
  src: url(${staticFile('fonts/cormorant-garamond-500.woff2')}) format('woff2');
}`,
  `@font-face {
  font-family: '${FONT_FAMILIES.primary}';
  font-style: normal;
  font-weight: 600;
  font-display: block;
  src: url(${staticFile('fonts/cormorant-garamond-600.woff2')}) format('woff2');
}`,
  `@font-face {
  font-family: '${FONT_FAMILIES.secondary}';
  font-style: normal;
  font-weight: 400;
  font-display: block;
  src: url(${staticFile('fonts/inter-400.woff2')}) format('woff2');
}`,
].join('\n');

if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = FONT_FACE_CSS;
  document.head.appendChild(styleElement);

  const fontsReady = delayRender('Loading bundled fonts');
  const loaded = Promise.all([
    document.fonts.load(`500 48px "${FONT_FAMILIES.primary}"`),
    document.fonts.load(`600 48px "${FONT_FAMILIES.primary}"`),
    document.fonts.load(`400 24px "${FONT_FAMILIES.secondary}"`),
  ]);
  loaded.then(() => continueRender(fontsReady));
}
