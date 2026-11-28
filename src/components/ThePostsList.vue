<template>
  <div class="blog-filters">
    <input
      v-model="search"
      type="search"
      class="search-field"
      :placeholder="t('blog.searchPlaceholder')"
      :aria-label="t('blog.searchLabel')"
    />
    <div v-if="categoryPills.length" class="pills" role="group" :aria-label="t('blog.filterLabel')">
      <button
        type="button"
        class="pill"
        :class="{ active: selectedCategory === null }"
        :aria-pressed="selectedCategory === null"
        @click="selectCategory(null)"
      >
        {{ t('blog.allCategories') }}
      </button>
      <button
        v-for="category in categoryPills"
        :key="category.id"
        type="button"
        class="pill"
        :class="{ active: selectedCategory === category.id }"
        :aria-pressed="selectedCategory === category.id"
        @click="selectCategory(category.id)"
      >
        {{ category.name }}
      </button>
    </div>
  </div>
  <section v-if="posts.length > 0">
    <article v-for="post in posts" :key="post.id" class="main-article">
      <img v-if="post.featuredImage" :src="post.featuredImage" alt="Featured Image" class="featured-image"/>
      <h3 v-html="post.title.rendered" class="title"></h3>
      <span class="date">{{ formatDate(post.date) }}</span>
      <div v-html="post.excerpt.rendered" class="excerpt"></div>
      <router-link :to="{ name: 'post', params: { slug: post.slug }}" class="read-link">
        {{ t('blog.readMore') }} <span aria-hidden="true">→</span>
      </router-link>
    </article>
  </section>
  <div class="no-post" v-else-if="!loading && hasFilters">
    <p>{{ t('blog.noResults') }}</p>
    <button class="read-more show-english" @click="clearFilters">{{ t('blog.clearFilters') }}</button>
  </div>
  <div class="no-post" v-else-if="!loading">
    <p>{{ t('blog.empty') }}</p>
    <button v-if="locale !== 'en'" class="read-more show-english" @click="setLocale('en')">
      {{ t('blog.showEnglish') }}
    </button>
  </div>
  <p class="no-post" v-else>{{ t('blog.loading') }}</p>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch } from 'vue';
import axios from 'axios';
import { WP_API_BASE } from '@/config';
import { locale, setLocale, t, formatDate, categoryIdsByLanguage, categoriesForLanguage } from '@/i18n';

const posts = ref([]);
const loading = ref(true);
const search = ref('');
const selectedCategory = ref(null);
const categoryPills = ref([]);
const maxExcerptLength = 150;
let allCategories = [];
let categoriesRequest = null;
let latestRequest = 0;
let observer = null;
let searchTimer = null;

const hasFilters = computed(() => Boolean(search.value.trim() || selectedCategory.value));

// Categories are fetched once and reused when the language changes.
const getCategoriesByLanguage = () => {
  if (!categoriesRequest) {
    categoriesRequest = axios
      .get(`${WP_API_BASE}/categories`, { params: { per_page: 100, _fields: 'id,slug,name,count' } })
      .then((response) => {
        allCategories = response.data;
        return categoryIdsByLanguage(response.data);
      })
      .catch((error) => {
        categoriesRequest = null;
        throw error;
      });
  }
  return categoriesRequest;
};

// Builds the post query for one language, or null when that language has no categories yet.
const postParamsFor = (lang, byLang) => {
  if (lang === 'en') {
    const otherLanguages = [...byLang.fr, ...byLang.es];
    return otherLanguages.length ? { categories_exclude: otherLanguages.join(',') } : {};
  }
  return byLang[lang].length ? { categories: byLang[lang].join(',') } : null;
};

const fetchPosts = async () => {
  const requestId = ++latestRequest;
  const lang = locale.value;
  loading.value = true;
  try {
    const byLang = await getCategoriesByLanguage();
    if (requestId === latestRequest) categoryPills.value = categoriesForLanguage(allCategories, lang);

    let params = postParamsFor(lang, byLang);
    if (params) {
      const query = search.value.trim();
      // A pill is always one of this language's categories, so it narrows the language filter.
      if (selectedCategory.value) params = { ...params, categories: String(selectedCategory.value) };
      if (query) params = { ...params, search: query };
    }
    // _embed returns the featured image with each post, so the list needs a single request.
    const postsData = params
      ? (await axios.get(`${WP_API_BASE}/posts/`, { params: { ...params, _embed: 'wp:featuredmedia' } })).data
      : [];

    for (const post of postsData) {
      post.featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null;
      post.excerpt.rendered = truncateExcerpt(post.excerpt.rendered);
    }

    if (requestId !== latestRequest) return; // a newer language was chosen meanwhile
    posts.value = postsData;
  } catch (error) {
    console.error('Error fetching posts:', error);
    if (requestId === latestRequest) posts.value = [];
  } finally {
    if (requestId === latestRequest) loading.value = false;
  }
  await nextTick(); // Wait for the DOM to update
  observeArticles();
};

const truncateExcerpt = (excerpt) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = excerpt;
  const text = tempDiv.textContent || tempDiv.innerText || "";
  if (text.length > maxExcerptLength) {
    return text.substring(0, maxExcerptLength) + '...';
  }
  return text;
};

const observeArticles = () => {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const ratio = entry.intersectionRatio;
        entry.target.style.opacity = ratio;
        entry.target.style.transform = `translateY(${20 * (1 - ratio)}px)`;
      });
    }, {
      threshold: Array.from({ length: 101 }, (_, i) => i / 100)  // Set thresholds at every percentage from 0 to 1
    });
  }
  observer.disconnect();
  document.querySelectorAll('.main-article').forEach(article => observer.observe(article));
};

const selectCategory = (id) => {
  selectedCategory.value = id;
  fetchPosts();
};

const clearFilters = () => {
  search.value = '';
  selectedCategory.value = null;
  fetchPosts();
};

// Wait for the user to stop typing before querying WordPress.
watch(search, () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(fetchPosts, 400);
});

onMounted(fetchPosts);
watch(locale, () => {
  selectedCategory.value = null; // category ids differ per language
  fetchPosts();
});
onBeforeUnmount(() => {
  clearTimeout(searchTimer);
  observer?.disconnect();
});
</script>


<style scoped lang="scss">
.blog-filters {
  width: 95%;
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.search-field {
  width: 100%;
  max-width: 480px;
  padding: 10px 20px;
  border: 1px solid #ddd;
  border-radius: 25px;
  background: white;
  font-family: inherit;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #507A95;
  }
}

.pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.pill {
  padding: 6px 16px;
  border: 1px solid #507A95;
  border-radius: 25px;
  background: white;
  color: #507A95;
  font-size: 0.9em;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;

  &:hover,
  &.active {
    background: #507A95;
    color: white;
  }
}

section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  width: 95%;
  max-width: 1200px;
  margin: auto;
  padding: 20px 0;
}

@media screen and (max-width: 992px) {
  section {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  section {
    grid-template-columns: 1fr;
  }
}

.main-article {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  background-color: white;
  border: 1px solid #ddd;
  box-sizing: border-box;
  border-radius: 25px; 
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.no-post {
  text-align: center;
  margin-top: 20px;
}

@media screen and (max-width: 768px) {
  .main-article {
    margin-left: 15px;
    margin-right: 15px;
  }
}

.featured-image {
  width: 100%;
  height: 200px; /* Fixed height for images */
  object-fit: scale-down;
  margin-bottom: 15px;
}

.title {
  font-size: 24px;
  line-height: 1.5;
  margin: 0 0 10px 0;
  height: 110px;
  display: flex;
  align-items: center;
}

@media screen and (max-width: 768px) {
  .title {
    font-size: 20px;
  }
}

.date {
  color: rgba(12, 17, 43, 0.9);
  font-size: 0.9em;
  font-weight: 300;
  margin-bottom: 10px;
}

.excerpt {
  line-height: 1.5em;
  color: rgba(12, 17, 43, 0.8);
  flex-grow: 1;
  margin-bottom: 20px;
}

.show-english {
  margin-top: 12px;
  cursor: pointer;
}

.read-link {
  color: #507A95;
  font-weight: 600;
  align-self: flex-start;

  &:hover {
    text-decoration: underline;
  }
}

.read-more {
  background: #507A95;
  border-radius: 25px;
  padding: 10px 20px;
  color: white;
  align-self: flex-start;
}

</style>
