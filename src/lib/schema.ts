import { SITE, abs } from '../config';
import { gamePath, type Game } from '../data/games';

type Json = Record<string, unknown>;

const ORG_ID = `${SITE.url}/#organization`;

export const organization = (): Json => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.name,
  url: abs('/'),
  logo: {
    '@type': 'ImageObject',
    url: abs('/icon-512.png'),
    width: 512,
    height: 512,
  },
});

export const website = (): Json => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: abs('/'),
  name: SITE.name,
  description: SITE.description,
  inLanguage: 'en',
  publisher: organization(),
});

export const itemList = (games: Game[], listName: string): Json => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: listName,
  numberOfItems: games.length,
  itemListElement: games.map((game, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: game.edition ? `${game.name} (${game.edition})` : game.name,
    url: abs(gamePath(game)),
  })),
});

export const linkList = (items: { name: string; href: string }[], listName: string): Json => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: listName,
  numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    url: abs(item.href),
  })),
});

export const videoGame = (game: Game): Json => {
  const name = game.edition ? `${game.name} (${game.edition})` : game.name;
  const base: Json = {
    '@context': 'https://schema.org',
    name,
    url: abs(gamePath(game)),
    description: game.seoDescription,
    image: [abs(`/og/${game.slug}.jpg`)],
    inLanguage: 'en',
    author: organization(),
    publisher: organization(),
    offers: {
      '@type': 'Offer',
      url: game.itchUrl,
      price: game.price.startsWith('$') ? game.price.replace(/[^0-9.].*$/, '').replace('$', '') : '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };

  if (game.kind === 'asset') {
    return {
      ...base,
      '@type': 'Product',
      category: game.genre,
      brand: organization(),
    };
  }

  return {
    ...base,
    '@type': 'VideoGame',
    genre: game.genre,
    gamePlatform: game.platforms,
    operatingSystem: game.platforms.join(', '),
    applicationCategory: 'Game',
    playMode: 'SinglePlayer',
  };
};

export const breadcrumb = (items: { name: string; href: string }[]): Json => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: abs(item.href),
  })),
});

export const faqPage = (faq: { q: string; a: string }[]): Json => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((entry) => ({
    '@type': 'Question',
    name: entry.q,
    acceptedAnswer: { '@type': 'Answer', text: entry.a },
  })),
});

export const article = (input: {
  title: string;
  description: string;
  path: string;
  published: Date;
  updated?: Date;
}): Json => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: input.title,
  description: input.description,
  url: abs(input.path),
  mainEntityOfPage: { '@type': 'WebPage', '@id': abs(input.path) },
  datePublished: input.published.toISOString().slice(0, 10),
  dateModified: (input.updated ?? input.published).toISOString().slice(0, 10),
  inLanguage: 'en',
  author: organization(),
  publisher: organization(),
});
