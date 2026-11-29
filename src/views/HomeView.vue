<template>
  <main>
    <TheJumbotron />
    <WaveDivider from="band" to="shell" size="lg" />
    <NowBuildingSection />
    <WaveDivider from="shell" to="band" flip />
    <MyWorkSections :projects="homeProjects" />
    <WaveDivider from="band" to="shell" />
    <DiarySection />
    <QuoteSection />
    <FooterComponent />
  </main>
</template>

<script setup>
import { computed } from 'vue';
import TheJumbotron from '@/components/TheJumbotron.vue';
import NowBuildingSection from '@/components/NowBuildingSection.vue';
import MyWorkSections from '@/components/MyWorkSections.vue';
import DiarySection from '@/components/DiarySection.vue';
import QuoteSection from '@/components/QuoteSection.vue';
import FooterComponent from '@/components/FooterComponent.vue';
import WaveDivider from '@/components/ui/WaveDivider.vue';
import { useProjects } from '@/projects';

const { projects } = useProjects();

// Afitpilot already has its own section above, so My Work shows the next three.
const homeProjects = computed(() => projects.value.filter((project) => project.id !== 1).slice(0, 3));
</script>
