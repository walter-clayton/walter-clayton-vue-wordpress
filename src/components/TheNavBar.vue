<script setup>
import { Bars3Icon, XMarkIcon, MagnifyingGlassIcon } from '@heroicons/vue/24/outline';
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import Logo from './icons/IconLogo.vue';
import { LOCALES, locale, setLocale, t } from '@/i18n';

const LINKS = [
  { to: '/', key: 'nav.home' },
  { to: '/blog', key: 'nav.blog' },
  { to: '/portfolio', key: 'nav.portfolio' },
  { to: '/about', key: 'nav.about' },
];

const route = useRoute();
const isMenuOpen = ref(false);
const hidden = ref(false);
let lastScroll = 0;

// Hide the bar while scrolling down, bring it back when scrolling up.
const handleScroll = () => {
  const current = window.scrollY;
  if (current < lastScroll || current < 72) hidden.value = false;
  else if (current > lastScroll + 10 && !isMenuOpen.value) hidden.value = true;
  lastScroll = current;
};

// The footer (id="contact") holds the social links on every page.
const goToContact = () => {
  isMenuOpen.value = false;
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
};

watch(() => route.fullPath, () => {
  isMenuOpen.value = false;
});

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }));
onBeforeUnmount(() => window.removeEventListener('scroll', handleScroll));
</script>

<template>
  <nav class="navbar bg-shell font-sans text-navy" :class="{ 'is-hidden': hidden }">
    <div class="flex items-center justify-between h-[72px] max-w-[1060px] mx-auto px-5 lg:px-0">
      <div class="flex items-center gap-9">
        <RouterLink to="/" aria-label="Walter Clayton" class="flex items-center">
          <Logo />
        </RouterLink>
        <div class="hidden md:flex items-center gap-9">
          <RouterLink
            v-for="link in LINKS"
            :key="link.to"
            :to="link.to"
            class="nav-link"
            :class="{ 'is-active': route.path === link.to }"
          >
            {{ t(link.key) }}
          </RouterLink>
        </div>
      </div>

      <div class="hidden md:flex items-center gap-6">
        <RouterLink :to="{ path: '/blog', hash: '#search' }" :aria-label="t('nav.search')" :title="t('nav.search')" class="hover:opacity-70">
          <MagnifyingGlassIcon class="w-5 h-5 stroke-2" />
        </RouterLink>
        <div class="flex items-center gap-2.5 text-sm" role="group" :aria-label="t('nav.language')">
          <template v-for="(lang, index) in LOCALES" :key="lang">
            <span v-if="index > 0" aria-hidden="true" class="text-taupe">·</span>
            <button
              type="button"
              :aria-pressed="locale === lang"
              class="uppercase tracking-[0.08em]"
              :class="locale === lang ? 'font-extrabold text-navy' : 'text-taupe hover:text-navy'"
              @click="setLocale(lang)"
            >
              {{ lang }}
            </button>
          </template>
        </div>
        <a href="#contact" class="nav-link" @click.prevent="goToContact">{{ t('nav.contact') }}</a>
      </div>

      <button
        type="button"
        class="p-2 -mr-2 md:hidden"
        aria-controls="mobile-menu"
        :aria-expanded="isMenuOpen"
        :aria-label="t('nav.menu')"
        @click="isMenuOpen = !isMenuOpen"
      >
        <XMarkIcon v-if="isMenuOpen" class="w-6 h-6" />
        <Bars3Icon v-else class="w-6 h-6" />
      </button>
    </div>

    <div v-if="isMenuOpen" id="mobile-menu" class="px-5 pb-6 md:hidden">
      <div class="flex flex-col gap-4">
        <RouterLink
          v-for="link in LINKS"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ 'is-active': route.path === link.to }"
        >
          {{ t(link.key) }}
        </RouterLink>
        <RouterLink :to="{ path: '/blog', hash: '#search' }" class="nav-link">{{ t('nav.search') }}</RouterLink>
        <a href="#contact" class="nav-link" @click.prevent="goToContact">{{ t('nav.contact') }}</a>
        <div class="flex gap-4 pt-2 text-sm" role="group" :aria-label="t('nav.language')">
          <button
            v-for="lang in LOCALES"
            :key="lang"
            type="button"
            :aria-pressed="locale === lang"
            class="uppercase tracking-[0.08em]"
            :class="locale === lang ? 'font-extrabold text-navy' : 'text-taupe'"
            @click="setLocale(lang)"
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
  left: 0;
  right: 0;
  z-index: 50;
  transition: transform 0.3s;
}
.navbar.is-hidden {
  transform: translateY(-100%);
}
.nav-link {
  font-size: 15px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-underline-offset: 6px;
}
.nav-link:hover,
.nav-link.is-active {
  text-decoration: underline;
  text-decoration-thickness: 1px;
}
</style>
