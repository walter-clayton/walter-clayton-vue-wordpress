<!-- Footer (Figma "Footer"): sand curve, logo, social icons, copyright. id="contact" is the nav's Contact target. -->
<template>
  <footer id="contact" class="relative overflow-hidden bg-shell">
    <svg
      class="absolute inset-x-0 top-0 w-full h-[300px] md:h-[520px]"
      viewBox="0.74 0.42 1439.28 519.15"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="footer-curve" x1="720" y1="-143.7" x2="720" y2="487.9" gradientUnits="userSpaceOnUse">
          <stop offset="0.6" stop-color="#D4CABC" />
          <stop offset="1" stop-color="#D4CABC" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M1440.02 519.573H0.742058V164.314C0.742058 164.314 462.249 259.04 863.265 185.301C1264.28 111.563 1440.02 0.425004 1440.02 0.425004V519.573Z"
        fill="url(#footer-curve)"
      />
    </svg>

    <div class="relative flex flex-col items-center gap-[22px] max-w-[1060px] mx-auto px-6 lg:px-0 pt-[180px] md:pt-[329px] pb-10">
      <RouterLink to="/" aria-label="Walter Clayton" class="footer-logo">
        <Logo />
      </RouterLink>
      <div class="flex items-center gap-7 text-2xl text-navy">
        <a href="https://www.linkedin.com/in/walter-clayton-2b50b4191/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="hover:opacity-70">
          <i class="fab fa-linkedin" aria-hidden="true"></i>
        </a>
        <a href="https://github.com/walter-clayton/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="hover:opacity-70">
          <i class="fab fa-github" aria-hidden="true"></i>
        </a>
        <!-- TODO: add Instagram once the profile URL is known:
        <a href="INSTAGRAM_URL" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="hover:opacity-70">
          <i class="fab fa-instagram" aria-hidden="true"></i>
        </a> -->
      </div>
      <hr class="w-full border-0 border-t border-navy/40" />
      <p class="font-lora text-[15px] text-taupe">&copy; {{ year }} Walter Clayton, {{ t('footer.rights') }}</p>
    </div>
  </footer>
</template>

<script setup>
import Logo from './icons/IconLogo.vue';
import { t } from '@/i18n';

const year = new Date().getFullYear();
</script>

<style scoped>
.footer-logo :deep(svg) {
  width: 64px;
  height: 44px;
}
.footer-logo :deep(.logo-container) {
  padding: 0;
}
</style>
