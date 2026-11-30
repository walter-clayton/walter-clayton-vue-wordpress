<template>
  <main>
    <TheJumbotron />
    <WaveDivider from="band" to="shell" size="lg" />

    <!-- Now & latest: Afitpilot (full time) and VZ Rent (latest client site) -->
    <section id="portfolio-section" class="bg-shell px-6 pt-8 pb-16 md:pt-10 md:pb-[100px]">
      <div class="flex flex-col items-center gap-10 md:gap-14 max-w-[1200px] mx-auto">
        <SectionTitle :title="t('portfolio.now.title')" :subtitle="t('portfolio.now.subtitle')" />
        <div class="grid w-full gap-8 md:gap-9 md:grid-cols-2 items-stretch">
          <article v-for="(item, index) in featured" :key="item.name" v-reveal="index * 120" class="lift flex flex-col overflow-hidden bg-paper rounded-lg shadow-card">
            <div class="zoom-img flex items-center justify-center h-[200px] md:h-[300px] bg-band">
              <img v-if="item.photo" :src="item.photo" alt="" class="object-cover w-full h-full" />
              <img v-else :src="item.logo" :alt="item.name" class="object-contain w-[240px] md:w-[320px] h-[84px]" />
            </div>
            <div class="flex flex-col items-start flex-1 gap-[18px] px-6 md:px-9 pt-7 pb-8">
              <div class="flex items-center justify-between w-full gap-4">
                <img :src="item.logo" :alt="item.name" class="object-contain object-left w-[130px] sm:w-[160px] md:w-[220px] h-10 sm:h-[48px] md:h-16" />
                <StatusLabel :color="item.dot">{{ t(item.status) }}</StatusLabel>
              </div>
              <p class="flex-1 font-lora text-base leading-[1.6] text-navy">{{ t(item.text) }}</p>
              <LinkPill :href="item.url" :label="item.domain" />
            </div>
          </article>
        </div>
      </div>
    </section>

    <WaveDivider from="shell" to="band" flip />

    <!-- All projects, filterable -->
    <section class="bg-band px-6 pt-4 pb-14 md:pt-5 md:pb-20">
      <div class="flex flex-col items-center gap-10 max-w-[1200px] mx-auto">
        <SectionTitle :title="t('portfolio.all.title')" line-on="band">
          <Lamp class="shrink-0 text-navy" />
        </SectionTitle>

        <div class="scroll-row self-stretch sm:self-auto sm:justify-center" role="group" :aria-label="t('portfolio.all.filterLabel')">
          <button
            v-for="filter in FILTERS"
            :key="filter"
            type="button"
            class="tag"
            :class="{ 'is-active': activeFilter === filter }"
            :aria-pressed="activeFilter === filter"
            @click="activeFilter = filter"
          >
            {{ t(`portfolio.all.${filter}`) }}<template v-if="filter === 'all'"> · {{ projects.length }}</template>
          </button>
        </div>

        <div v-if="projects.length" class="grid w-full gap-8 md:gap-9 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCard v-for="(project, index) in visibleProjects" :key="project.id" :project="project" :index="index" />
        </div>
        <p v-else class="font-lora">{{ t('common.loading') }}</p>

        <button v-if="filteredProjects.length > PREVIEW" type="button" class="btn-secondary" @click="showAll = !showAll">
          {{ showAll ? t('portfolio.all.showFewer') : t('portfolio.all.showAll', { n: filteredProjects.length }) }}
        </button>
      </div>
    </section>

    <WaveDivider from="band" to="shell" />
    <BackToTop />
    <FooterComponent />
  </main>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import TheJumbotron from '../components/TheJumbotron.vue';
import FooterComponent from '../components/FooterComponent.vue';
import ProjectCard from '../components/ProjectCard.vue';
import SectionTitle from '../components/ui/SectionTitle.vue';
import StatusLabel from '../components/ui/StatusLabel.vue';
import LinkPill from '../components/ui/LinkPill.vue';
import WaveDivider from '../components/ui/WaveDivider.vue';
import BackToTop from '../components/ui/BackToTop.vue';
import Lamp from '../assets/svgs/LampSVG.vue';
import { useProjects } from '@/projects';
import { t } from '@/i18n';

const FILTERS = ['all', 'own', 'client', 'experiment'];
const PREVIEW = 6;

// The two cards at the top. Status dots are accent hints: turquoise = in progress, ochre = live.
const featured = [
  {
    name: 'Afitpilot',
    logo: '/assets/afitpilot-logo.png',
    status: 'status.inProgress',
    dot: 'turquoise',
    text: 'portfolio.now.afitpilot',
    url: 'https://www.afitpilot.com',
    domain: 'afitpilot.com',
  },
  {
    name: 'VZ Rent',
    logo: '/assets/vzrent-logo.png',
    photo: '/assets/vzrent-photo.jpg',
    status: 'status.live',
    dot: 'ochre',
    text: 'portfolio.now.vzrent',
    url: 'https://vzrent.com',
    domain: 'vzrent.com',
  },
];

const { projects } = useProjects();
const activeFilter = ref('all');
const showAll = ref(false);

const filteredProjects = computed(() =>
  activeFilter.value === 'all' ? projects.value : projects.value.filter((project) => project.type === activeFilter.value)
);
const visibleProjects = computed(() => (showAll.value ? filteredProjects.value : filteredProjects.value.slice(0, PREVIEW)));

watch(activeFilter, () => {
  showAll.value = false;
});
</script>
