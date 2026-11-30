<script setup>
import { watch } from 'vue';
import { useRoute } from 'vue-router';
import TheNavBar from './components/TheNavBar.vue';
import { locale, t } from './i18n';
import { setPageMeta } from './seo';

const route = useRoute();

// Tab title per page, in the chosen language. Posts set their own (ThePost.vue).
watch(
  [() => route.name, locale],
  () => {
    if (!route.name || route.name === 'post') return;
    const hero = t(`hero.${String(route.name)}`);
    setPageMeta({
      title: route.name === 'home' ? '' : hero?.title?.join(' '),
      description: route.meta.description,
    });
  },
  { immediate: true }
);
</script>

<template>
  <div>
    <header>
      <TheNavBar />
    </header>
    <RouterView v-slot="{ Component, route: viewRoute }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="viewRoute.path" />
      </Transition>
    </RouterView>
  </div>
</template>
