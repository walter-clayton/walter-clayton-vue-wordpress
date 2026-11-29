import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: {
      title: ["WALTER CLAYTON"],
      subtitle: 'Bridging the gap between technology and fitness.',
      description: "I build custom websites that captivate your audience and deliver measurable results. Let's craft a digital experience that helps your business grow.",
      buttons: [
        { text: 'Discover My Portfolio', link: '#work-section' },
        { text: 'Request a Free Consultation', link: '#ComingSoon' }
      ],
      svg: 'HomeSVG'
    }
  },
  {
    path: '/portfolio',
    name: 'portfolio',
    component: () => import('../views/PortfolioView.vue'),
    meta: {
      title: ['Featured Work'],
      subtitle: "Showcasing my web solutions and creative endeavors.",
      description: "I design websites and apps that bring ideas to life and help businesses succeed.",
      buttons: [
        { text: 'View My Portfolio', link: '#portfolio-section' },
        { text: 'Discover My Skills', link: '#ComingSoon' }
      ]
    },
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../views/BlogView.vue'),
    meta: {
      title: ['Digital Diary'],
      subtitle: 'Training science, product building, and more…',
      description: "Read about my latest thoughts on web development and project updates.",
      buttons: [
        { text: 'Explore All Blog Posts', link: '#blog-section' },
        { text: 'Get the Latest Updates', link: '#ComingSoon' }
      ]
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: {
      title: ['Shaping Digital Experiences'],
      subtitle: 'From Self-Taught Coder to Web Architect',
      description: "I started as a self-taught coder and grew into a web architect, driven by curiosity and a passion for problem-solving. Every project I take on is an opportunity to create something meaningful for businesses.",
      buttons: [
        { text: 'Read My Full Story', link: '#story-section' },
        { text: 'See My Work in Action', link: '#ComingSoon' }
      ]
    },
  },
  {
    path: '/post/:slug',
    name: 'post',
    component: () => import('../components/ThePost.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      };
    } else {
      return { top: 0 };
    }
  },
});

export default router;
