<template>
  <div v-if="showModal" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
    <div class="w-full max-w-md p-8 text-center bg-white rounded-md shadow-lg">
      <WrenchScrewdriverIcon class="mx-auto mb-4 size-12" />
      <h2 class="mb-4 text-2xl font-bold">{{ t('comingSoon.title') }}</h2>
      <p>{{ t('comingSoon.body') }}
        <br> {{ t('comingSoon.follow') }}
        <a href="https://github.com/walter-clayton" class="underline">
          GitHub
        </a>
      </p>
      <button @click="closeModal" class="px-5 py-2 mt-5 text-white rounded-md btn-primary">{{ t('comingSoon.close') }}</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import { WrenchScrewdriverIcon } from '@heroicons/vue/24/solid';
import { t } from '@/i18n';

defineProps({
  showModal: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(['close']);

const closeModal = () => {
  emit('close');
};
</script>