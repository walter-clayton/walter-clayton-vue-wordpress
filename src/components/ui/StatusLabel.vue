<!-- Coloured dot + small uppercase label, e.g. "● In progress". The dot is one of the accent hints. -->
<template>
  <span class="inline-flex items-center gap-2 whitespace-nowrap eyebrow">
    <span class="rounded-full shrink-0" :class="[DOTS[color], small ? 'w-[7px] h-[7px]' : 'w-2 h-2']" aria-hidden="true"></span>
    <span><slot /></span>
  </span>
</template>

<script setup>
defineProps({
  color: { type: String, default: 'turquoise' }, // turquoise | ochre | mud
  small: { type: Boolean, default: false },
});

const DOTS = { turquoise: 'bg-turquoise', ochre: 'bg-ochre', mud: 'bg-mud' };
</script>
