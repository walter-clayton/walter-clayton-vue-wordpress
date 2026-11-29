<!-- External link pill (Figma "Link pill"): ↗ domain -->
<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="inline-flex items-center gap-2 px-[14px] py-2 rounded-full bg-shell font-sans text-sm text-navy transition-colors hover:bg-navy hover:text-paper"
  >
    <ArrowUpRightIcon class="w-3.5 h-3.5 stroke-2" aria-hidden="true" />
    <span>{{ label }}</span>
  </a>
</template>

<script setup>
import { ArrowUpRightIcon } from '@heroicons/vue/24/outline';

defineProps({
  href: { type: String, required: true },
  label: { type: String, required: true },
});
</script>
