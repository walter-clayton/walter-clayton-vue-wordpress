import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import reveal from './directives/reveal';
import './style.css';
// Only the brand icon font is used (footer social links).
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';

const app = createApp(App);
app.use(router);
app.directive('reveal', reveal);
app.mount('#app');
