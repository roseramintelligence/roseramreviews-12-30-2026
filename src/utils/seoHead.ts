import { HERO_BANNER_IMAGE } from '../data/reviewMedia';

export interface SeoHeadPayload {
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
  ogType?: 'website' | 'article';
  imagePath?: string;
  imageAlt?: string;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function syncPageSeoHead({
  title,
  description,
  keywords,
  canonicalPath,
  ogType = 'website',
  imagePath = HERO_BANNER_IMAGE,
  imageAlt = 'SCAM Review caution and verification desk checking online apps and websites',
}: SeoHeadPayload) {
  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `https://roseram.com${cleanPath}`;
  const fullImageUrl = imagePath.startsWith('http')
    ? imagePath
    : `https://roseram.com${imagePath.startsWith('/') ? imagePath : `/${imagePath}`}`;

  document.title = title;

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'keywords', keywords.join(', '));
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  upsertCanonical(canonicalUrl);

  upsertMeta('property', 'og:type', ogType);
  upsertMeta('property', 'og:site_name', 'SCAM Review');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', fullImageUrl);
  upsertMeta('property', 'og:image:alt', imageAlt);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', fullImageUrl);
  upsertMeta('name', 'twitter:image:alt', imageAlt);
}
