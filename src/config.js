/**
 * Catalogue configuration.
 * ------------------------------------------------------------------
 * Replace the entries in `pages` with your own SVG files:
 *  1. drop the .svg files into  public/pages/
 *  2. list them here, in reading order
 *  3. keep the `title` short — it is used in the table of contents and
 *     in the share text.
 *
 * Page 1 (the cover) and the last page are shown on their own, centred.
 * Everything in between is shown two-up on desktop and one-up on
 * tablet / phone.
 */
export const catalogue = {
  id: 'azure-2026',
  title: 'Azure Series',
  subtitle: 'Digital Catalogue 2026',
  issuer: 'Atlas',
  edition: 'Volume 01',
  link: typeof window !== 'undefined' ? window.location.href : '',

  // Reading order = flip order.
  pages: [
    { src: '/pages/motor-maintenance-1.svg', title: 'Motor Maintenance 1' },
    { src: '/pages/motor-maintenance.svg', title: 'Motor Maintenance' },
    { src: '/pages/page-1-test.svg', title: 'Page 3' },
    { src: '/pages/blank.svg', title: 'Page 4' },
    { src: '/pages/blank.svg', title: 'Page 5' },
    { src: '/pages/blank.svg', title: 'Page 6' },
    { src: '/pages/blank.svg', title: 'Page 7' },
    { src: '/pages/blank.svg', title: 'Page 8' },
  ],

  /**
   * Optional table of contents. If omitted, one is generated from
   * `pages` automatically.
   * Keys starting with `#` jump to a group inside an SVG, e.g.
   *   { label: 'Meridian lamp', page: 4, target: '#p-meridian' }
   */
  contents: [
    { label: 'Home', page: 1 },
    { label: 'About Us', page: 2 },
    { label: 'Motor', page: 3 },
    { label: 'Pump', page: 4 },
    { label: 'Gearbox', page: 5 },
    { label: 'Compressor', page: 6 },
    { label: 'Contact Us', page: 7 },
  ],
};

export const THEME = {
  brand: '#1565c0',
  brandDark: '#08213a',
};
