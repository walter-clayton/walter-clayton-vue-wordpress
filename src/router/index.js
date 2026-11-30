import { createRouter, createWebHistory } from 'vue-router';

// Hero button links: "#id" scrolls on the page, "/path" opens another page, "https://" opens a new tab.
// Button text lives in src/messages.js (hero.<route>.buttons), in the same order.
const LINKEDIN = 'https://www.linkedin.com/in/walter-clayton-2b50b4191/';

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: {
      title: ['WALTER CLAYTON'],
      description: 'Walter Clayton builds Afitpilot, a platform that closes the gap between good AI programming and good coaching.',
      buttons: [{ link: '#work-section' }, { link: LINKEDIN }],
      svg: 'HomeSVG',
    },
  },
  {
    path: '/portfolio',
    name: 'portfolio',
    component: () => import('../views/PortfolioView.vue'),
    meta: {
      title: ['Featured Work'],
      description: 'Afitpilot, VZ Rent and 20 more projects: own products, client work and experiments.',
      buttons: [{ link: '#portfolio-section' }, { link: '/about' }],
    },
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../views/BlogView.vue'),
    meta: {
      title: ['Digital Diary'],
      description: 'Training science, product building, and more, in English and French.',
      buttons: [{ link: '#blog-section' }, { link: '/blog#search' }],
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: {
      title: ['Shaping Digital Experiences'],
      description: 'From self-taught coder to web architect: the story behind Afitpilot and Akwanza.',
      buttons: [{ link: '#story-section' }, { link: '/portfolio' }],
    },
  },
  {
    path: '/post/:slug',
    name: 'post',
    component: () => import('../components/ThePost.vue'),
  },
  // Unknown addresses go home instead of showing a blank page.
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

// Pages fade out and in (see App.vue); scroll once the new page is on screen.
const PAGE_TRANSITION_MS = 200;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const router = createRouter({
  history: createWebHistory(),
  routes,
  async scrollBehavior(to, from, savedPosition) {
    if (to.path === from.path && to.hash) return { el: to.hash, behavior: 'smooth' };
    if (to.path !== from.path) await wait(PAGE_TRANSITION_MS);
    if (savedPosition) return savedPosition;
    if (to.hash) {
      await wait(120); // let the page render its sections first
      return { el: to.hash, behavior: 'smooth' };
    }
    return { top: 0 };
  },
});

export default router;
