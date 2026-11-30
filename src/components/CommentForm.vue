<template>
  <div>
    <div v-if="commentSuccess" class="p-3 mb-4 rounded-lg font-lora text-sm text-navy bg-shell border-l-4 border-turquoise" role="status">
      {{ commentSuccess }}
    </div>
    
    <div v-if="commentError" class="p-3 mb-4 rounded-lg font-lora text-sm text-navy bg-shell border-l-4 border-ochre" role="alert">
      {{ commentError }}
    </div>

    <form @submit.prevent="$emit('submit')" class="space-y-4">
      <div>
        <label for="name" class="label">{{ t('commentForm.name') }} *</label>
        <input
          id="name"
          v-model="newComment.author"
          type="text"
          required
          class="field"
        >
      </div>

      <div>
        <label for="email" class="label">
          {{ t('commentForm.email') }}
          <span class="font-normal normal-case tracking-normal text-taupe">{{ t('commentForm.emailHint') }}</span>
        </label>
        <input
          id="email"
          v-model="newComment.email"
          type="email"
          class="field"
        >
      </div>

      <!-- Honeypot field -->
      <div class="hidden">
        <input
          type="text"
          :value="honeypot"
          @input="$emit('update:honeypot', $event.target.value)"
          autocomplete="off"
          tabindex="-1"
        />
      </div>

      <div>
        <label for="comment" class="label">{{ t('commentForm.comment') }} *</label>
        <textarea
          id="comment"
          v-model="newComment.content"
          required
          rows="4"
          class="field"
        ></textarea>
      </div>

      <div class="space-y-2">
        <label class="label">
          {{ t('commentForm.captcha') }} *
        </label>
        <div class="flex items-center space-x-2">
          <span class="font-sans font-bold text-lg">{{ captcha.num1 }} + {{ captcha.num2 }} = </span>
          <input
            type="number"
            v-model="captcha.userAnswer"
            required
            class="field !w-24"
            placeholder="?"
          >
        </div>
      </div>

      <button
        type="submit"
        :disabled="isSubmitting"
        class="btn-primary disabled:opacity-50 disabled:pointer-events-none"
      >
        {{ isSubmitting ? t('commentForm.submitting') : t('commentForm.submit') }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { t } from '@/i18n';

defineProps({
  commentSuccess: String,
  commentError: String,
  newComment: Object,
  captcha: Object,
  honeypot: String,
  isSubmitting: Boolean
});

defineEmits(['submit', 'update:honeypot']);
</script>

<script>
export default {
  name: 'CommentForm'
}
</script>

<style scoped>
.label {
  display: block;
  margin-bottom: 6px;
  font-family: 'Nunito Sans', system-ui, sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #202733;
}
.field {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d4cabc;
  border-radius: 12px;
  background: #fefefd;
  font-family: Lora, Georgia, serif;
  font-size: 16px; /* 16px stops iOS zooming into the field */
  color: #202733;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.field:focus {
  outline: none;
  border-color: #507a95;
  box-shadow: 0 0 0 3px rgba(80, 122, 149, 0.2);
}
</style>
