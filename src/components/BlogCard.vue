<!-- Blog post card (Figma "Blog Card"). The whole card links to the post. -->
<template>
  <article v-reveal="(index % 3) * 110" class="lift relative flex flex-col gap-4 h-full px-5 pt-5 pb-6 bg-paper rounded-[20px] shadow-card-sm">
    <div v-if="post.image" class="zoom-img">
      <img :src="post.image" alt="" class="object-cover w-full h-[190px]" loading="lazy" />
    </div>
    <StatusLabel v-if="post.category" small>{{ post.category }}</StatusLabel>
    <h3 class="font-sans font-light text-[21px] md:text-[23px] leading-[1.35] text-navy">
      <RouterLink :to="{ name: 'post', params: { slug: post.slug } }" class="card-link" v-html="post.title"></RouterLink>
    </h3>
    <time :datetime="post.date" class="font-lora text-sm text-navy">{{ formatDate(post.date) }}</time>
    <p class="flex-1 font-lora text-[15px] leading-[1.6] text-navy">{{ post.excerpt }}</p>
    <span class="read-more font-sans font-bold text-sm text-slate" aria-hidden="true">{{ t('blog.readMore') }} <span class="arrow">→</span></span>
  </article>
</template>

<script setup>
import StatusLabel from './ui/StatusLabel.vue';
import { t, formatDate } from '@/i18n';

defineProps({
  post: { type: Object, required: true },
  index: { type: Number, default: 0 },
});
</script>

<style scoped>
/* Stretch the title link over the whole card so any click opens the post. */
.card-link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 20px;
}
.card-link:focus-visible {
  outline: none;
}
.card-link:focus-visible::after {
  outline: 2px solid #507a95;
  outline-offset: 2px;
}
article:hover .read-more .arrow {
  transform: translateX(4px);
}
.arrow {
  display: inline-block;
  transition: transform 0.3s;
}
article:hover .card-link {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}
</style>
