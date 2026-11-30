<!-- Home: three projects on the sand band, lamp in the title, braces around the button (Figma "My work"). -->
<template>
  <section id="work-section" class="bg-band px-6 pt-8 pb-14 md:pt-10 md:pb-20">
    <div class="flex flex-col items-center gap-10 md:gap-14 max-w-[1200px] mx-auto">
      <SectionTitle :title="t('home.myWork.title')" line-on="band">
        <Lamp class="shrink-0 text-navy" />
      </SectionTitle>

      <div v-if="projects.length" class="grid w-full gap-8 md:gap-9 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="(project, index) in projects" :key="project.id" :project="project" :index="index" />
      </div>
      <p v-else class="font-lora">{{ t('home.myWork.empty') }}</p>

      <div class="flex items-end justify-center w-full text-shell">
        <BraceLeft class="hidden lg:block shrink-0" />
        <RouterLink :to="{ name: 'portfolio' }" class="btn-primary group shrink-0">
          {{ t('home.myWork.button') }}
          <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span>
        </RouterLink>
        <BraceRight class="hidden lg:block shrink-0" />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from './ui/SectionTitle.vue';
import ProjectCard from './ProjectCard.vue';
import Lamp from '../assets/svgs/LampSVG.vue';
import BraceLeft from '../assets/svgs/BraceLeftSVG.vue';
import BraceRight from '../assets/svgs/BraceRightSVG.vue';
import { t } from '@/i18n';

defineProps({
  projects: { type: Array, default: () => [] },
});
</script>
