// Tab title and share tags for the page being viewed.
// Note: link-preview crawlers don't run JavaScript, so they always see the defaults in index.html.
const SITE = 'Walter Clayton';
const DEFAULT_IMAGE = 'https://walterclayton.com/og-image.png';

const setTag = (attr, key, content) => {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export const setPageMeta = ({ title, description, image = DEFAULT_IMAGE, type = 'website' }) => {
  const fullTitle = title ? `${title} | ${SITE}` : `${SITE} | Technology × Fitness`;
  const url = window.location.origin + window.location.pathname;
  document.title = fullTitle;
  if (description) {
    setTag('name', 'description', description);
    setTag('property', 'og:description', description);
    setTag('name', 'twitter:description', description);
  }
  setTag('property', 'og:title', fullTitle);
  setTag('name', 'twitter:title', fullTitle);
  setTag('property', 'og:url', url);
  setTag('property', 'og:type', type);
  setTag('property', 'og:image', image);
  setTag('name', 'twitter:image', image);
  document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
};
