<!-- Blog page body: search + filters, featured post on the band, grid of posts with "Load more". -->
<template>
  <div>
    <!-- Search & filter -->
    <section id="blog-section" class="bg-shell px-6 pt-5 pb-10">
      <div class="flex flex-col gap-6 max-w-[1060px] mx-auto">
        <form id="search" role="search" class="search-field" @submit.prevent="runSearch">
          <MagnifyingGlassIcon class="w-6 h-6 shrink-0 stroke-2 text-navy" aria-hidden="true" />
          <input
            ref="searchInput"
            v-model="search"
            type="search"
            class="flex-1 min-w-0 bg-transparent font-lora italic text-base md:text-[19px] text-navy placeholder:text-taupe outline-none"
            :placeholder="t('blog.searchPlaceholder')"
            :aria-label="t('blog.searchLabel')"
          />
          <button type="submit" class="hidden sm:block shrink-0 px-5 py-2.5 rounded-full bg-navy text-paper font-sans font-extrabold text-[15px] leading-none hover:opacity-90">
            {{ t('blog.searchButton') }}
          </button>
        </form>

        <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div v-if="pills.length" class="scroll-row" role="group" :aria-label="t('blog.filterLabel')">
            <button type="button" class="tag" :class="{ 'is-active': !category }" :aria-pressed="!category" @click="selectCategory('')">
              {{ t('blog.allCategories') }}
            </button>
            <button
              v-for="pill in pills"
              :key="pill.ids"
              type="button"
              class="tag"
              :class="{ 'is-active': category === pill.ids }"
              :aria-pressed="category === pill.ids"
              @click="selectCategory(pill.ids)"
            >
              {{ pill.name }}
            </button>
          </div>
          <label class="relative self-start md:self-auto shrink-0 font-sans font-bold text-sm text-navy">
            <span class="sr-only">{{ t('blog.sortLabel') }}</span>
            <select v-model="order" class="appearance-none bg-transparent pr-4 cursor-pointer outline-none" @change="reload">
              <option value="desc">{{ t('blog.newest') }}</option>
              <option value="asc">{{ t('blog.oldest') }}</option>
            </select>
            <span class="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] pointer-events-none" aria-hidden="true">▾</span>
          </label>
        </div>
      </div>
    </section>

    <!-- Featured post: the newest one, shown when not searching -->
    <template v-if="featured">
      <WaveDivider from="shell" to="band" flip />
      <section class="bg-band px-6 pt-2.5 pb-8">
        <article v-reveal class="featured lift relative flex flex-col md:flex-row md:items-center gap-6 md:gap-12 max-w-[1060px] mx-auto p-5 md:pl-6 md:pr-12 md:py-6 bg-paper rounded-[20px] shadow-card">
          <div v-if="featured.image" class="zoom-img w-full md:w-[52%] shrink-0 rounded-lg">
            <img :src="featured.image" alt="" class="object-cover w-full h-[220px] md:h-[320px]" />
          </div>
          <div class="flex flex-col items-start gap-4">
            <StatusLabel small>{{ t('blog.featured') }}<template v-if="featured.category"> · {{ featured.category }}</template></StatusLabel>
            <h2 class="font-sans font-light text-[26px] md:text-[34px] leading-[1.25] text-navy">
              <RouterLink :to="{ name: 'post', params: { slug: featured.slug } }" class="card-link" v-html="featured.title"></RouterLink>
            </h2>
            <time :datetime="featured.date" class="font-lora text-sm text-navy">{{ formatDate(featured.date) }}</time>
            <p class="font-lora text-base leading-[1.6] text-navy">{{ featured.excerpt }}</p>
            <span class="font-sans font-bold text-[15px] text-slate" aria-hidden="true">{{ t('blog.readArticle') }} →</span>
          </div>
        </article>
      </section>
      <WaveDivider from="band" to="shell" />
    </template>

    <!-- Posts -->
    <section class="bg-shell px-6 pt-4 pb-12">
      <div class="flex flex-col items-center gap-9 max-w-[1200px] mx-auto">
        <div v-if="gridPosts.length" class="grid w-full gap-8 md:gap-9 md:grid-cols-2 lg:grid-cols-3 items-start">
          <BlogCard v-for="(post, index) in gridPosts" :key="post.id" :post="post" :index="index" />
        </div>

        <p v-if="loading" class="font-lora">{{ t('blog.loading') }}</p>
        <div v-else-if="loadError" class="flex flex-col items-center gap-4 font-lora text-center">
          <p>{{ t('blog.error') }}</p>
          <button type="button" class="btn-secondary" @click="reload">{{ t('blog.retry') }}</button>
        </div>
        <div v-else-if="!posts.length" class="flex flex-col items-center gap-4 font-lora text-center">
          <p>{{ hasFilters ? t('blog.noResults') : t('blog.empty') }}</p>
          <button v-if="hasFilters" type="button" class="btn-secondary" @click="clearFilters">{{ t('blog.clearFilters') }}</button>
          <button v-else-if="locale !== 'en'" type="button" class="btn-secondary" @click="setLocale('en')">{{ t('blog.showEnglish') }}</button>
        </div>

        <button v-if="hasMore && !loading" type="button" class="btn-secondary" :disabled="loadingMore" @click="loadMore">
          {{ loadingMore ? t('blog.loading') : t('blog.loadMore') }}
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline';
import BlogCard from './BlogCard.vue';
import StatusLabel from './ui/StatusLabel.vue';
import WaveDivider from './ui/WaveDivider.vue';
import { fetchPosts, categoryPills } from '@/blogApi';
import { locale, setLocale, t, formatDate } from '@/i18n';

const PAGE_SIZE = 9;

const route = useRoute();
const searchInput = ref(null);
const posts = ref([]);
const total = ref(0);
const pills = ref([]);
const loading = ref(true);
const loadingMore = ref(false);
const loadError = ref(false);
const search = ref('');
const category = ref('');
const order = ref('desc');
let latestRequest = 0;
let searchTimer = null;

const hasFilters = computed(() => Boolean(search.value.trim() || category.value));
// The newest post gets the featured slot, unless the reader is searching or reading oldest-first.
const showFeatured = computed(() => !search.value.trim() && order.value === 'desc');
const featured = computed(() => (showFeatured.value ? posts.value[0] : null));
const gridPosts = computed(() => (showFeatured.value ? posts.value.slice(1) : posts.value));
const hasMore = computed(() => posts.value.length < total.value);

const query = (offset, perPage) => ({
  lang: locale.value,
  search: search.value,
  category: category.value,
  order: order.value,
  offset,
  perPage,
});

const reload = async () => {
  const requestId = ++latestRequest;
  clearTimeout(searchTimer);
  loading.value = true;
  loadError.value = false;
  try {
    // One extra post on the first page fills the featured slot and keeps the grid rows full.
    const result = await fetchPosts(query(0, showFeatured.value ? PAGE_SIZE + 1 : PAGE_SIZE));
    if (requestId !== latestRequest) return; // a newer search or language replaced this one
    posts.value = result.posts;
    total.value = result.total;
  } catch (error) {
    console.error('Error fetching posts:', error);
    if (requestId === latestRequest) {
      posts.value = [];
      total.value = 0;
      loadError.value = true;
    }
  } finally {
    if (requestId === latestRequest) loading.value = false;
  }
};

const loadMore = async () => {
  const requestId = latestRequest;
  loadingMore.value = true;
  try {
    const result = await fetchPosts(query(posts.value.length, PAGE_SIZE));
    if (requestId === latestRequest) posts.value = [...posts.value, ...result.posts];
  } catch (error) {
    console.error('Error fetching more posts:', error);
  } finally {
    loadingMore.value = false;
  }
};

const loadPills = async () => {
  try {
    pills.value = await categoryPills(locale.value);
  } catch (error) {
    console.error('Error fetching categories:', error);
    pills.value = [];
  }
};

const runSearch = () => reload();

const selectCategory = (ids) => {
  category.value = ids;
  reload();
};

const clearFilters = () => {
  search.value = '';
  category.value = '';
  reload();
};

const focusSearchIfAsked = async () => {
  if (route.hash !== '#search') return;
  await nextTick();
  searchInput.value?.focus({ preventScroll: true });
};

// Search as the reader types, once they pause.
watch(search, () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(reload, 400);
});

watch(locale, () => {
  category.value = ''; // category ids differ per language
  loadPills();
  reload();
});

watch(() => route.hash, focusSearchIfAsked);

onMounted(() => {
  loadPills();
  reload();
  focusSearchIfAsked();
});

onBeforeUnmount(() => clearTimeout(searchTimer));
</script>

<style scoped>
.search-field {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 16px 14px 22px;
  border-radius: 999px;
  background: #fefefd;
  box-shadow: 0 2px 10px 0 rgba(33, 38, 51, 0.1);
  transition: box-shadow 0.2s;
}
@media (min-width: 768px) {
  .search-field {
    padding: 20px 24px 20px 28px;
  }
}
.search-field:focus-within {
  box-shadow: 0 0 0 2px #507a95, 0 2px 10px 0 rgba(33, 38, 51, 0.1);
}
/* Hide the browser's own clear button so the field matches the design. */
input[type='search']::-webkit-search-cancel-button {
  -webkit-appearance: none;
}

.card-link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 20px;
}
.featured:hover .card-link {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
}
</style>
