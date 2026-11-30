<!-- Page hero on the sand band (Figma "Hero"). Text comes from the translations;
     links and the optional illustration come from the route meta. -->
<template>
  <section class="bg-band pt-[72px]">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-8 max-w-[1060px] mx-auto px-6 lg:px-0 pt-10 pb-4 md:pt-[90px] md:pb-2.5">
      <div class="flex flex-col items-start gap-5 md:gap-[30px]">
        <h1
          class="rise font-sans font-black text-[40px] sm:text-[52px] md:text-[64px] lg:text-[76px] leading-[1.05] tracking-[-0.01em] text-navy max-w-[700px]"
          :class="{ 'lg:whitespace-nowrap': svgComponent }"
        >
          {{ title }}
        </h1>
        <p class="rise font-sans font-extrabold text-[22px] sm:text-2xl md:text-[34px] leading-[1.25] text-navy max-w-[700px]" style="animation-delay: 90ms">{{ subtitle }}</p>
        <div v-if="buttons.length" class="rise flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto pt-2 md:pt-3" style="animation-delay: 180ms">
          <template v-for="(button, index) in buttons" :key="button.link">
            <RouterLink v-if="button.link.startsWith('/')" :to="button.link" :class="buttonClass(index)">{{ button.text }}</RouterLink>
            <a v-else-if="button.link.startsWith('http')" :href="button.link" target="_blank" rel="noopener noreferrer" :class="buttonClass(index)">
              {{ button.text }} <ArrowUpRightIcon class="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </a>
            <a v-else :href="button.link" :class="buttonClass(index)" @click.prevent="scrollTo(button.link)">{{ button.text }}</a>
          </template>
        </div>
      </div>
      <div v-if="svgComponent" class="hero-illustration rise self-center shrink-0" style="animation-delay: 250ms">
        <component :is="svgComponent" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, shallowRef, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowUpRightIcon } from '@heroicons/vue/24/outline';
import { t } from '@/i18n';

const route = useRoute();
const svgComponent = shallowRef(null);

const hero = computed(() => {
  const translated = t(`hero.${String(route.name)}`);
  return typeof translated === 'object' ? translated : {};
});
const title = computed(() => (hero.value.title || route.meta.title || []).join(' '));
const subtitle = computed(() => hero.value.subtitle || '');
const buttons = computed(() =>
  (route.meta.buttons || []).map((button, index) => ({ ...button, text: hero.value.buttons?.[index] || '' }))
);

const buttonClass = (index) => [index === 0 ? 'btn-primary' : 'btn-secondary', 'w-full sm:w-auto'];

const scrollTo = (hash) => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });

const loadSVG = async () => {
  const name = route.meta.svg;
  svgComponent.value = name ? (await import(`@/assets/svgs/${name}.vue`)).default : null;
};

watch(() => route.name, loadSVG);
onMounted(loadSVG);
</script>

<style scoped>
/* The home head SVG is drawn at 500x500; scale it down with the layout. */
.hero-illustration :deep(svg) {
  width: min(340px, 60vw);
  height: auto;
}
</style>
