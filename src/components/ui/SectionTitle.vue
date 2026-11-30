<!-- Section heading (Figma "Section Title"): bold title, rounded rule, optional subtitle.
     Put an icon in the default slot (the lamp) to split the rule in two around it.
     The rule draws outwards from the centre when the title scrolls into view. -->
<template>
  <header v-reveal class="flex flex-col items-center w-full gap-4 md:gap-[22px] text-center">
    <h2 class="font-sans font-black text-[30px] sm:text-[36px] md:text-[44px] leading-tight tracking-[-0.01em] text-navy">{{ title }}</h2>
    <div class="flex items-center w-full gap-5 md:gap-10">
      <template v-if="$slots.default">
        <span class="rule rule-left flex-1 h-1.5 md:h-2 rounded" :class="lineClass"></span>
        <slot />
        <span class="rule rule-right flex-1 h-1.5 md:h-2 rounded" :class="lineClass"></span>
      </template>
      <span v-else class="rule rule-center flex-1 h-1.5 md:h-2 rounded" :class="lineClass"></span>
    </div>
    <p v-if="subtitle" class="font-lora text-base sm:text-[17px] md:text-[19px] text-navy max-w-[640px]">{{ subtitle }}</p>
  </header>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  // Background the title sits on: the rule takes the other base colour.
  lineOn: { type: String, default: 'shell' },
});

const lineClass = computed(() => (props.lineOn === 'band' ? 'bg-shell' : 'bg-band'));
</script>
