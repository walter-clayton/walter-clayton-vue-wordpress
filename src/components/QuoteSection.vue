<!-- Saint-Exupéry quote, credited to Airman's Odyssey, found via Let My People Go Surfing. -->
<template>
  <section class="flex flex-col items-center gap-7 px-6 pt-14 pb-12 md:pt-20 md:pb-[60px] text-center bg-shell">
    <div class="flex items-center gap-6" aria-hidden="true">
      <span class="w-20 md:w-[120px] h-2 rounded bg-band"></span>
      <span class="w-3 h-3 rounded-full bg-ochre"></span>
      <span class="w-20 md:w-[120px] h-2 rounded bg-band"></span>
    </div>
    <figure class="flex flex-col items-center gap-7 max-w-[1000px]">
      <blockquote class="font-lora italic text-2xl md:text-[36px] leading-[1.4] text-navy">{{ t('quote.text') }}</blockquote>
      <figcaption class="font-sans font-bold text-[13px] uppercase tracking-[0.12em] text-navy">{{ t('quote.credit') }}</figcaption>
    </figure>
    <p v-if="showSource" class="font-lora italic text-[15px] text-taupe">{{ t('quote.source') }}</p>
  </section>
</template>

<script setup>
import { t } from '@/i18n';

defineProps({
  showSource: { type: Boolean, default: true },
});
</script>
