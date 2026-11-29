<!-- Page hero on the sand band (Figma "Hero"). Text comes from the translations;
     links and the optional illustration come from the route meta. -->
<template>
  <section class="bg-band pt-[72px]">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-8 max-w-[1060px] mx-auto px-6 lg:px-0 pt-14 pb-6 md:pt-[90px] md:pb-2.5">
      <div class="flex flex-col items-start gap-6 md:gap-[30px]">
        <h1 class="font-sans font-black text-[44px] md:text-[64px] lg:text-[76px] leading-[1.05] tracking-[-0.01em] text-navy max-w-[700px]" :class="{ 'lg:whitespace-nowrap': svgComponent }">{{ title }}</h1>
        <p class="font-sans font-extrabold text-2xl md:text-[34px] leading-[1.25] text-navy max-w-[700px]">{{ subtitle }}</p>
        <div v-if="buttons.length" class="flex flex-wrap gap-4 pt-3">
          <a
            v-for="(button, index) in buttons"
            :key="button.link"
            :href="button.link"
            :class="index === 0 ? 'btn-primary' : 'btn-secondary'"
            @click.prevent="handleButtonClick(button)"
          >
            {{ button.text }}
          </a>
        </div>
      </div>
      <div v-if="svgComponent" class="hero-illustration self-center shrink-0">
        <component :is="svgComponent" />
      </div>
    </div>

    <ComingSoonModal v-if="showModal" :showModal="showModal" @close="showModal = false" />
  </section>
</template>

<script setup>
import { ref, computed, shallowRef, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import ComingSoonModal from './ComingSoonModal.vue';
import { t } from '@/i18n';

const route = useRoute();
const emit = defineEmits(['loaded']);
const showModal = ref(false);
const svgComponent = shallowRef(null);

const hero = computed(() => {
  const translated = t(`hero.${String(route.name)}`);
  return typeof translated === 'object' ? translated : {};
});
const title = computed(() => (hero.value.title || route.meta.title || []).join(' '));
const subtitle = computed(() => hero.value.subtitle || route.meta.subtitle || '');
const buttons = computed(() =>
  (route.meta.buttons || []).map((button, index) => ({ ...button, text: hero.value.buttons?.[index] || button.text }))
);

const loadSVG = async () => {
  const name = route.meta.svg;
  svgComponent.value = name ? (await import(`@/assets/svgs/${name}.vue`)).default : null;
};

const handleButtonClick = (button) => {
  if (button.link === '#ComingSoon') {
    showModal.value = true;
  } else if (button.link.startsWith('#')) {
    document.querySelector(button.link)?.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.location.href = button.link;
  }
};

watch(() => route.name, loadSVG);
onMounted(() => {
  loadSVG();
  emit('loaded');
});
</script>

<style scoped>
/* The home head SVG is drawn at 500x500; scale it down with the layout. */
.hero-illustration :deep(svg) {
  width: min(340px, 80vw);
  height: auto;
}
</style>
