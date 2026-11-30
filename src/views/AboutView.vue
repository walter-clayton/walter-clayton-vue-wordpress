<template>
  <main>
    <TheJumbotron />
    <WaveDivider from="band" to="shell" size="lg" />

    <!-- Story -->
    <section id="story-section" class="bg-shell px-6 pt-8 pb-14 md:pt-10 md:pb-20">
      <div class="flex flex-col gap-10 max-w-[930px] mx-auto">
        <img v-if="featuredImage" v-reveal :src="featuredImage" alt="" class="object-cover w-full aspect-[930/532]" />
        <div class="flex flex-col gap-6 font-lora text-lg md:text-[21px] leading-[1.65] text-navy">
          <p v-for="(paragraph, index) in aboutData.content.paragraphs" :key="index" v-html="paragraph"></p>
        </div>
      </div>
    </section>

    <!-- Inspirations -->
    <section class="bg-shell px-6 pt-5 pb-14 md:pb-[60px]">
      <div class="flex flex-col items-center gap-10 md:gap-14 max-w-[1200px] mx-auto">
        <SectionTitle :title="t('about.inspirations.title')" :subtitle="t('about.inspirations.subtitle')" />
        <div class="grid w-full gap-6 md:gap-7 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(item, index) in t('about.inspirations.items')"
            :key="item.name"
            v-reveal="(index % 4) * 100"
            class="lift flex flex-col items-center gap-4 px-6 pt-6 pb-7 text-center bg-paper rounded-lg shadow-card"
          >
            <figure v-if="inspirations[index]?.image" class="w-full -mt-1">
              <div class="zoom-img rounded-md">
                <img
                  :src="inspirations[index].image"
                  :alt="item.name"
                  :style="{ objectPosition: inspirations[index].position || 'center' }"
                  class="object-cover w-full aspect-[4/3] grayscale-[35%]"
                  loading="lazy"
                />
              </div>
              <figcaption v-if="inspirations[index].credit" class="mt-1.5 font-lora text-[11px] text-taupe">
                <a v-if="inspirations[index].source" :href="inspirations[index].source" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ inspirations[index].credit }}</a>
                <template v-else>{{ inspirations[index].credit }}</template>
              </figcaption>
            </figure>
            <h3 class="font-sans font-extrabold text-2xl text-navy">{{ item.name }}</h3>
            <p class="font-lora text-[15px] leading-[1.55] text-navy">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <WaveDivider from="shell" to="band" flip size="lg" />

    <!-- The gap -->
    <section class="bg-band px-6 py-5">
      <div class="flex flex-col items-start gap-[22px] max-w-[1060px] mx-auto">
        <p class="font-sans font-bold text-[13px] uppercase tracking-[0.12em] text-mud">{{ t('about.gap.eyebrow') }}</p>
        <h2 class="font-sans font-black text-[36px] md:text-[48px] leading-tight tracking-[-0.01em] text-navy">{{ t('about.gap.title') }}</h2>
        <p class="font-lora text-lg md:text-[19px] leading-[1.65] text-navy">{{ t('about.gap.body') }}</p>
        <a href="https://www.afitpilot.com" target="_blank" rel="noopener noreferrer" class="btn-primary group">
          {{ t('about.gap.button') }}
          <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>
    </section>

    <WaveDivider from="band" to="shell" size="lg" />
    <QuoteSection :show-source="false" />
    <FooterComponent />
  </main>
</template>

<script setup>
import TheJumbotron from '../components/TheJumbotron.vue';
import FooterComponent from '../components/FooterComponent.vue';
import QuoteSection from '../components/QuoteSection.vue';
import SectionTitle from '../components/ui/SectionTitle.vue';
import WaveDivider from '../components/ui/WaveDivider.vue';
import aboutData from '@/assets/about.json';
import profileImage from '@/assets/profile-abstract.webp';
import inspirations from '@/inspirations';
import { t } from '@/i18n';

const featuredImage = aboutData.featuredImage ? profileImage : null;
</script>
