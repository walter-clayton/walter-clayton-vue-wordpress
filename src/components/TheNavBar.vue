<script setup>
import { Bars3Icon } from '@heroicons/vue/24/outline';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import Logo from './icons/IconLogo.vue';
import { LOCALES, locale, setLocale, t } from '@/i18n';

const isMenuOpen = ref(false);
const showNavbar = ref(true);
const lastScrollPosition = ref(0);
const route = useRoute();

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

// Handle clicking outside of the menu to close it
const handleClickOutside = (e) => {
  const menu = document.getElementById('mobile-menu');
  const menuButton = document.querySelector('button[aria-controls="mobile-menu"]');
  if (menu && menuButton && !menu.contains(e.target) && !menuButton.contains(e.target)) {
    isMenuOpen.value = false;
  }
};

// Handle scroll to show/hide navbar
const handleScroll = () => {
  const currentScrollPosition = window.pageYOffset;

  if (currentScrollPosition < lastScrollPosition.value) {
    // User is scrolling up
    showNavbar.value = true;
  } else if (currentScrollPosition > lastScrollPosition.value + 10) {
    // User is scrolling down
    showNavbar.value = false;
  }

  lastScrollPosition.value = currentScrollPosition;
};

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside);
  window.addEventListener('scroll', handleScroll);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleClickOutside);
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <nav v-show="showNavbar" class="bg-[#EEEAE2] font-avenir tracking-widest navbar">
    <div class="px-2 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <!-- Container for logo and navigation items -->
      <div class="relative flex items-center justify-between h-16">
        <!-- Mobile: Center logo, larger screens: Align logo and links together -->
        <div class="flex items-center justify-center flex-1 space-x-4 sm:justify-start">
          <!-- Logo -->
          <a href="/" class="flex items-center">
            <Logo/>
          </a>
          <!-- Navigation links for larger screens -->
          <div class="hidden space-x-4 sm:flex">
            <RouterLink
              to="/"
              :class="`px-3 py-2 text-base font-medium hover:font-bold hover:underline ${route.path === '/' ? 'underline' : ''}`"
            >
              {{ t('nav.home') }}
            </RouterLink>
            <RouterLink
              to="/blog"
              :class="`px-3 py-2 text-base font-medium hover:font-bold hover:underline ${route.path === '/blog' ? 'underline' : ''}`"
            >
              {{ t('nav.blog') }}
            </RouterLink>
            <RouterLink
              to="/portfolio"
              :class="`px-3 py-2 text-base font-medium hover:font-bold hover:underline ${route.path === '/portfolio' ? 'underline' : ''}`"
            >
              {{ t('nav.portfolio') }}
            </RouterLink>
            <RouterLink
              to="/about"
              :class="`px-3 py-2 text-base font-medium hover:font-bold hover:underline ${route.path === '/about' ? 'underline' : ''}`"
            >
              {{ t('nav.about') }}
            </RouterLink>
          </div>
        </div>

        <!-- Language switcher (desktop) -->
        <div class="items-center hidden space-x-2 text-sm sm:flex" aria-label="Language">
          <template v-for="(lang, index) in LOCALES" :key="lang">
            <span v-if="index > 0" aria-hidden="true" class="text-[#837D74]">·</span>
            <button
              type="button"
              @click="setLocale(lang)"
              :aria-pressed="locale === lang"
              :class="`px-1 uppercase ${locale === lang ? 'font-bold text-[#202733]' : 'text-[#837D74] hover:text-[#202733]'}`"
            >
              {{ lang }}
            </button>
          </template>
        </div>

        <!-- Mobile menu button in top right -->
        <div class="absolute right-2 top-2 sm:hidden">
          <button
            type="button"
            @click="toggleMenu"
            class="relative inline-flex items-center justify-center p-2"
            aria-controls="mobile-menu"
            aria-expanded="false"
            aria-label="Toggle menu"
          >
            <Bars3Icon v-if="!isMenuOpen" class="block w-6 h-6" />
            <!-- X icon -->
            <svg
              v-if="isMenuOpen"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="w-6 h-6"
            >
              <path
                fill-rule="evenodd"
                d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu, show/hide based on menu state. -->
    <div v-if="isMenuOpen" class="sm:hidden" id="mobile-menu">
      <div class="px-2 pt-2 pb-3 space-y-1">
        <RouterLink
          @click="toggleMenu"
          to="/"
          :class="`block px-3 py-2 text-base font-medium hover:font-bold hover:underline ${route.path === '/' ? 'underline' : ''}`"
        >
          {{ t('nav.home') }}
        </RouterLink>
        <RouterLink
          @click="toggleMenu"
          to="/blog"
          :class="`block px-3 py-2 text-base font-medium hover:font-bold hover:underline ${route.path === '/blog' ? 'underline' : ''}`"
        >
          {{ t('nav.blog') }}
        </RouterLink>
        <RouterLink
          @click="toggleMenu"
          to="/portfolio"
          :class="`block px-3 py-2 text-base font-medium hover:font-bold hover:underline ${route.path === '/portfolio' ? 'underline' : ''}`"
        >
          {{ t('nav.portfolio') }}
        </RouterLink>
        <RouterLink
          @click="toggleMenu"
          to="/about"
          :class="`block px-3 py-2 text-base font-medium hover:font-bold hover:underline ${route.path === '/about' ? 'underline' : ''}`"
        >
          {{ t('nav.about') }}
        </RouterLink>
        <div class="flex px-3 pt-2 space-x-3 text-sm" aria-label="Language">
          <button
            v-for="lang in LOCALES"
            :key="lang"
            type="button"
            @click="setLocale(lang); toggleMenu()"
            :aria-pressed="locale === lang"
            :class="`uppercase ${locale === lang ? 'font-bold underline' : 'text-[#837D74]'}`"
          >
            {{ lang }}
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  background-color: #EEEAE2;
  transition: top 0.3s;
  z-index: 50;
}
</style>
