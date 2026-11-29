/**
 * Site-wide configuration.
 *
 * Values marked TODO are the only things you need to fill in by hand.
 * Anything left empty is hidden from the UI instead of rendering a dead link.
 */
export const SITE = {
  name: 'Offscript Interactive',
  shortName: 'Offscript',
  url: 'https://offscript-interactive.netlify.app',
  description:
    'Offscript Interactive is a solo game studio making short, atmospheric indie games: PSX-style psychological horror and anomaly detection games for Windows, Linux and Android.',
  lang: 'en',
  locale: 'en_US',
  developer: 'Toprak Talha Karcılar',

  links: {
    itch: 'https://toprakpt1.itch.io',
    /** TODO: GitHub profile URL, left empty so the footer never shows a dead link. */
    github: '',
    /** TODO: contact e-mail address. */
    email: '',
  },

  analytics: {
    /**
     * GoatCounter site code. The dashboard lives at https://<code>.goatcounter.com.
     * Override with PUBLIC_GOATCOUNTER_CODE on Netlify; set it to an empty string
     * to drop the script entirely.
     */
    goatcounterCode: import.meta.env.PUBLIC_GOATCOUNTER_CODE ?? 'toprak',
  },

  verification: {
    /** Optional: Google Search Console HTML-tag verification value. */
    google: import.meta.env.PUBLIC_GSC_VERIFICATION ?? '',
  },
} as const;

export const NAV = [
  { label: 'Games', href: '/games/' },
  { label: 'Journal', href: '/journal/' },
  { label: 'About', href: '/about/' },
] as const;

export const abs = (pathname: string) => new URL(pathname, SITE.url).href;
