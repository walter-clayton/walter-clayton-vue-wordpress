<!-- "↑ Top" button that appears after scrolling (Figma "Top button"). -->
<template>
  <button
    v-show="visible"
    type="button"
    :title="t('common.goToTop')"
    class="fixed z-40 flex flex-col items-center justify-center rounded-full bottom-5 right-5 w-16 h-16 md:w-[78px] md:h-[78px] bg-navy text-paper opacity-75 transition-opacity hover:opacity-100"
    @click="scrollToTop"
  >
    <span class="font-sans font-bold text-[22px] leading-none" aria-hidden="true">↑</span>
    <span class="font-lora text-sm">{{ t('common.top') }}</span>
  </button>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { t } from '@/i18n';

const visible = ref(false);
const onScroll = () => {
  visible.value = window.scrollY > 300;
};
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>
