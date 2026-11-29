import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import reveal from './directives/reveal';
import './style.css';
// Only the brand icon font is used (footer social links).
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';

// After a deploy, a tab still running the old build asks for page files that no longer exist
// (the server answers with index.html). Reload once to pick up the new build.
const RELOAD_KEY = 'wc-reloaded-after-deploy';
const reloadForNewBuild = (event) => {
  if (sessionStorage.getItem(RELOAD_KEY)) return; // already tried: don't loop
  event?.preventDefault?.();
  sessionStorage.setItem(RELOAD_KEY, '1');
  window.location.reload();
};
window.addEventListener('vite:preloadError', reloadForNewBuild);
router.onError((error, to) => {
  if (/dynamically imported module|Importing a module script failed/i.test(error?.message || '')) {
    if (sessionStorage.getItem(RELOAD_KEY)) return;
    sessionStorage.setItem(RELOAD_KEY, '1');
    window.location.assign(to.fullPath); // open the page they were going to
  }
});
router.isReady().then(() => setTimeout(() => sessionStorage.removeItem(RELOAD_KEY), 10000));

const app = createApp(App);
app.use(router);
app.directive('reveal', reveal);
app.mount('#app');
