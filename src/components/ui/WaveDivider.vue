<!-- Wave between two sections (Figma "Decor / Wave").
     from = colour of the section above, to = colour of the section below.
     flip turns the wave over so consecutive waves don't repeat the same curve. -->
<template>
  <div class="wave" :class="size === 'lg' ? 'h-[60px] md:h-[150px]' : 'h-[48px] md:h-[120px]'" :style="{ backgroundColor: flip ? COLORS[from] : COLORS[to] }" aria-hidden="true">
    <svg
      class="block w-full h-full"
      :class="{ 'rotate-180': flip }"
      viewBox="0.74 0.84 1443.32 148.55"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1444.06 77.5205V0.843191L0.738477 0.840528V149.386C0.738477 149.386 480.863 5.65503 905.016 77.5205C1329.17 149.386 1444.06 77.5205 1444.06 77.5205Z"
        :fill="flip ? COLORS[to] : COLORS[from]"
      />
    </svg>
  </div>
</template>

<script setup>
defineProps({
  from: { type: String, default: 'band' },
  to: { type: String, default: 'shell' },
  flip: { type: Boolean, default: false },
  size: { type: String, default: 'md' }, // 'lg' under the hero, 'md' between sections
});

const COLORS = { band: '#D4CABC', shell: '#EEEAE2' };
</script>

<style scoped>
.wave {
  width: 100%;
  margin-top: -1px; /* no hairline gap between the section and its wave */
}
</style>
