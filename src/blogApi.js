// WordPress posts for one site language. Shared by the blog page and the Home "Digital Diary".
import axios from 'axios';
import { WP_API_BASE } from '@/config';
import { categoryIdsByLanguage } from '@/i18n';

let categoriesRequest = null;

// WordPress.com sometimes refuses a request when several arrive at once: try once more after a pause.
const getWithRetry = async (url, config) => {
  try {
    return await axios.get(url, config);
  } catch (error) {
    if (error.response && error.response.status < 500 && error.response.status !== 429) throw error;
    await new Promise((resolve) => setTimeout(resolve, 800));
    return axios.get(url, config);
  }
};

// Categories are fetched once per page load and reused when the language changes.
export const getCategories = () => {
  if (!categoriesRequest) {
    categoriesRequest = getWithRetry(`${WP_API_BASE}/categories`, { params: { per_page: 100, _fields: 'id,slug,name,count' } })
      .then((response) => {
        const all = response.data;
        // Display names without the language suffix ("Afitpilot - fr" -> "Afitpilot").
        const names = new Map(all.map((c) => [c.id, c.name.replace(/\s*-(en|fr|es)$/i, '')]));
        return { all, byLang: categoryIdsByLanguage(all), names };
      })
      .catch((error) => {
        categoriesRequest = null;
        throw error;
      });
  }
  return categoriesRequest;
};

// Query for one language, or null when that language has no categories yet (nothing to show).
const languageParams = (lang, byLang) => {
  if (lang === 'en') {
    const otherLanguages = [...byLang.fr, ...byLang.es];
    return otherLanguages.length ? { categories_exclude: otherLanguages.join(',') } : {};
  }
  return byLang[lang].length ? { categories: byLang[lang].join(',') } : null;
};

const plainText = (html, maxLength) => {
  const div = document.createElement('div');
  div.innerHTML = html;
  const text = (div.textContent || '').trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
};

/**
 * Fetch posts in one language.
 * @returns {Promise<{ posts: Array, total: number }>}
 */
export const fetchPosts = async ({ lang, search = '', category = '', order = 'desc', offset = 0, perPage = 9 }) => {
  const { byLang, names } = await getCategories();
  let params = languageParams(lang, byLang);
  if (!params) return { posts: [], total: 0 };

  // A pill's categories all belong to this language, so they narrow the language filter
  // (for English the categories_exclude above still applies).
  if (category) params = { ...params, categories: category };
  if (search.trim()) params = { ...params, search: search.trim() };

  const response = await getWithRetry(`${WP_API_BASE}/posts/`, {
    // _embed returns the featured image with each post, so the list needs a single request.
    params: { ...params, order, orderby: 'date', offset, per_page: perPage, _embed: 'wp:featuredmedia' },
  });

  const posts = response.data.map((post) => ({
    id: post.id,
    slug: post.slug,
    date: post.date,
    title: post.title.rendered,
    excerpt: plainText(post.excerpt.rendered, 150),
    image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null,
    category: names.get(post.categories?.[0]) || '',
  }));

  return { posts, total: Number(response.headers['x-wp-total']) || posts.length };
};

const LANG_SUFFIX = /-(en|fr|es)$/;
const MIN_POSTS_FOR_PILL = 5;

/**
 * Filter pills for one language: [{ name, ids }], where ids is a comma-separated category list.
 * English also includes the older categories that have no language suffix, merged by name
 * (afitpilot + afitpilot-en become one "Afitpilot" pill).
 */
export const categoryPills = async (lang) => {
  const { all, names } = await getCategories();
  const pills = new Map();
  for (const category of all) {
    const suffix = category.slug.match(LANG_SUFFIX)?.[1] || (lang === 'en' ? 'en' : null);
    // Keep the row short: skip catch-all categories and ones with only a handful of posts.
    if (suffix !== lang || category.count < MIN_POSTS_FOR_PILL || /^(uncategorized|blog)(-|$)/.test(category.slug)) continue;
    const name = names.get(category.id);
    pills.set(name, [...(pills.get(name) || []), category.id]);
  }
  return [...pills]
    .map(([name, ids]) => ({ name, ids: ids.join(',') }))
    .sort((a, b) => a.name.localeCompare(b.name));
};
