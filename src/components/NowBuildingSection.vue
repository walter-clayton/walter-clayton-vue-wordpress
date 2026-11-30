<!-- Home: what Walter is building full time (Figma "Now building"). -->
<template>
  <section id="now-building-section" class="bg-shell px-6 pt-10 pb-16 md:pt-[60px] md:pb-[90px]">
    <div class="flex flex-col items-center gap-10 md:gap-14 max-w-[1200px] mx-auto">
      <SectionTitle :title="t('home.nowBuilding.title')" :subtitle="t('home.nowBuilding.subtitle')" />
      <article v-reveal class="lift flex flex-col items-start gap-[22px] w-full px-6 py-8 md:pl-14 md:pr-16 md:py-12 bg-paper rounded-lg shadow-card">
        <StatusLabel color="turquoise">{{ t('status.fullTime') }}</StatusLabel>
        <img src="/assets/afitpilot-logo.png" alt="Afitpilot" class="object-contain object-left w-[240px] md:w-[300px] h-[60px] md:h-[76px]" />
        <p class="font-lora text-base md:text-lg leading-[1.65] text-navy">{{ t('home.nowBuilding.body') }}</p>
        <div class="pt-1.5">
          <LinkPill href="https://www.afitpilot.com" label="afitpilot.com" />
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from './ui/SectionTitle.vue';
import StatusLabel from './ui/StatusLabel.vue';
import LinkPill from './ui/LinkPill.vue';
import { t } from '@/i18n';
</script>
