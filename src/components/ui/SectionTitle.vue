<!-- Section heading (Figma "Section Title"): bold title, rounded rule, optional subtitle.
     Put an icon in the default slot (the lamp) to split the rule in two around it. -->
<template>
  <header class="flex flex-col items-center w-full gap-[22px] text-center">
    <h2 class="font-sans font-black text-[32px] md:text-[44px] leading-tight tracking-[-0.01em] text-navy">{{ title }}</h2>
    <div class="flex items-center w-full gap-6 md:gap-10">
      <span class="flex-1 h-2 rounded" :class="lineClass"></span>
      <template v-if="$slots.default">
        <slot />
        <span class="flex-1 h-2 rounded" :class="lineClass"></span>
      </template>
    </div>
    <p v-if="subtitle" class="font-lora text-[17px] md:text-[19px] text-navy">{{ subtitle }}</p>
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
