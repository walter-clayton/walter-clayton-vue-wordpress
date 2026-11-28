<template>
  <section v-if="posts.length > 0">
    <article v-for="post in posts" :key="post.id" class="main-article">
      <img v-if="post.featuredImage" :src="post.featuredImage" alt="Featured Image" class="featured-image"/>
      <h3 v-html="post.title.rendered" class="title"></h3>
      <span class="date">{{ formatDate(post.date) }}</span>
      <div v-html="post.excerpt.rendered" class="excerpt"></div>
      <div class="read-more">
        <router-link :to="{ name: 'post', params: { slug: post.slug }}">
          {{ t('blog.readMore') }}
        </router-link>
      </div>
    </article>
  </section>
  <div class="no-post" v-else-if="!loading">
    <p>{{ t('blog.empty') }}</p>
    <button v-if="locale !== 'en'" class="read-more show-english" @click="setLocale('en')">
      {{ t('blog.showEnglish') }}
    </button>
  </div>
  <p class="no-post" v-else>{{ t('blog.loading') }}</p>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue';
import axios from 'axios';
import { WP_API_BASE } from '@/config';
import { locale, setLocale, t, formatDate, categoryIdsByLanguage } from '@/i18n';

const posts = ref([]);
const loading = ref(true);
const maxExcerptLength = 150;
let categoriesRequest = null;
let latestRequest = 0;
let observer = null;

// Categories are fetched once and reused when the language changes.
const getCategoriesByLanguage = () => {
  if (!categoriesRequest) {
    categoriesRequest = axios
      .get(`${WP_API_BASE}/categories`, { params: { per_page: 100, _fields: 'id,slug' } })
      .then((response) => categoryIdsByLanguage(response.data))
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
    const params = postParamsFor(lang, await getCategoriesByLanguage());
    const postsData = params ? (await axios.get(`${WP_API_BASE}/posts/`, { params })).data : [];

    for (const post of postsData) {
      if (post.featured_media) {
        try {
          const mediaResponse = await axios.get(`${WP_API_BASE}/media/${post.featured_media}`);
          post.featuredImage = mediaResponse.data.source_url;
        } catch (error) {
          console.error(`Error fetching media for post ID ${post.id}:`, error);
        }
      }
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

onMounted(fetchPosts);
watch(locale, fetchPosts);
onBeforeUnmount(() => observer?.disconnect());
</script>


<style scoped lang="scss">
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

.read-more {
  background: #507A95;
  border-radius: 25px; 
  padding: 10px 20px;
  color: white;
  align-self: flex-start;
}

</style>
