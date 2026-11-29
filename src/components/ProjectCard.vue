<!-- Project card (Figma "Project Card"): logo, one-paragraph description, one link. -->
<template>
  <article v-reveal class="relative flex flex-col items-center gap-[22px] h-full px-7 pt-7 pb-[26px] text-center bg-paper rounded-lg shadow-card-sm transition-shadow hover:shadow-card">
    <span
      v-if="project.badge"
      class="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full border font-sans font-bold text-[11px] leading-none uppercase tracking-[0.1em]"
      :class="BADGES[project.badge]"
    >
      {{ t(`badges.${project.badge}`) }}
    </span>
    <img :src="project.featureImage" :alt="project.title" class="object-contain w-full max-w-[320px] h-24" loading="lazy" />
    <p class="flex-1 font-lora text-[15px] leading-[1.55] text-navy">{{ project.description }}</p>
    <LinkPill :href="project.website_link" :label="project.website" />
  </article>
</template>

<script setup>
import LinkPill from './ui/LinkPill.vue';
import { t } from '@/i18n';

defineProps({
  project: { type: Object, required: true },
});

// Badge colours are accent hints: ochre for what's new, mud for what's on hold.
const BADGES = { latest: 'border-ochre text-ochre', parked: 'border-mud text-mud' };
</script>
