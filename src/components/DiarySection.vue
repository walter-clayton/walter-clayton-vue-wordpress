<!-- Home: the three latest posts in the current language (Figma "Digital diary"). -->
<template>
  <section class="bg-shell px-6 pt-10 pb-14 md:pt-[60px] md:pb-[90px]">
    <div class="flex flex-col items-center gap-10 md:gap-14 max-w-[1200px] mx-auto">
      <SectionTitle :title="t('home.diary.title')" :subtitle="t('home.diary.subtitle')" />
      <div v-if="posts.length" class="grid w-full gap-8 md:gap-9 md:grid-cols-3 items-start">
        <BlogCard v-for="post in posts" :key="post.id" :post="post" />
      </div>
      <p v-else class="font-lora">{{ loading ? t('blog.loading') : t('blog.empty') }}</p>
      <RouterLink :to="{ name: 'blog' }" class="btn-secondary">{{ t('home.diary.button') }}</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue';
import SectionTitle from './ui/SectionTitle.vue';
import BlogCard from './BlogCard.vue';
import { fetchPosts } from '@/blogApi';
import { locale, t } from '@/i18n';

const posts = ref([]);
const loading = ref(true);
let latestRequest = 0;

const load = async () => {
  const requestId = ++latestRequest;
  loading.value = true;
  try {
    const result = await fetchPosts({ lang: locale.value, perPage: 3 });
    if (requestId === latestRequest) posts.value = result.posts;
  } catch (error) {
    console.error('Error fetching posts:', error);
    if (requestId === latestRequest) posts.value = [];
  } finally {
    if (requestId === latestRequest) loading.value = false;
  }
};

watch(locale, load, { immediate: true });
</script>
