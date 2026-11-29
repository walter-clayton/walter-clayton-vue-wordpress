<!-- NowBuildingSection.vue -->
<template>
  <BaseSection :title="t('home.nowBuilding.title')" id="now-building-section">
    <template v-slot:content>
      <article class="flex flex-col items-center max-w-xl p-6 text-center transition bg-white rounded-lg shadow-md hover:shadow-lg">
        <img src="/assets/afitpilot-logo.png" alt="Afitpilot logo" class="object-scale-down w-full h-12 mb-4" />
        <p class="my-4 text-sm leading-relaxed">{{ t('home.nowBuilding.body') }}</p>
        <a
          href="https://www.afitpilot.com"
          class="flex items-center justify-center p-1 mt-4 text-sm transition bg-[#F3F0EB] rounded-full font-avenir hover:bg-[#202733] hover:text-white"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ArrowRightStartOnRectangleIcon class="w-6 h-4" />
          <span class="p-1">afitpilot.com</span>
        </a>
      </article>
    </template>
  </BaseSection>
</template>

<script setup>
import { ArrowRightStartOnRectangleIcon } from '@heroicons/vue/24/outline';
import BaseSection from './BaseSection.vue';
import { t } from '@/i18n';
</script>
