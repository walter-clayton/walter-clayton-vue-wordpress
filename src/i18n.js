import { ref, watch } from 'vue';

export const LOCALES = ['en', 'fr', 'es'];
const STORAGE_KEY = 'wc-locale';

const DATE_LOCALES = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES' };

const messages = {
  en: {
    nav: { home: 'HOME', blog: 'BLOG', portfolio: 'PORTFOLIO', about: 'ABOUT' },
    hero: {
      home: {
        title: ['WALTER CLAYTON'],
        subtitle: 'Creating websites that engage and convert.',
        buttons: ['Discover My Portfolio', 'Request a Free Consultation'],
      },
      portfolio: {
        title: ['Featured Work'],
        subtitle: 'Showcasing my web solutions and creative endeavors.',
        buttons: ['View My Portfolio', 'Discover My Skills'],
      },
      blog: {
        title: ['Digital Diary'],
        subtitle: 'Web development, tech challenges, and more...',
        buttons: ['Explore All Blog Posts', 'Get the Latest Updates'],
      },
      about: {
        title: ['Shaping Digital Experiences'],
        subtitle: 'From Self-Taught Coder to Web Architect',
        buttons: ['Read My Full Story', 'See My Work in Action'],
      },
    },
    home: {
      nowBuilding: {
        title: 'NOW BUILDING',
        body: 'AI can write a decent training program, and a good coach knows the athlete in front of them, but the two rarely meet. Afitpilot is a platform for coaches that closes that gap: adaptive programs the coach shapes, with AI that keeps up with the athlete week after week.',
      },
    },
    blog: {
      readMore: 'Read More',
      loading: 'Loading...',
      empty: 'No posts yet.',
      showEnglish: 'Show English posts',
      searchPlaceholder: 'Search posts...',
      searchLabel: 'Search blog posts',
      allCategories: 'All',
      filterLabel: 'Filter by category',
      noResults: 'No posts match your search.',
      clearFilters: 'Clear filters',
    },
  },
  fr: {
    nav: { home: 'ACCUEIL', blog: 'BLOG', portfolio: 'PORTFOLIO', about: 'À PROPOS' },
    hero: {
      home: {
        title: ['WALTER CLAYTON'],
        subtitle: 'Des sites web qui captivent et convertissent.',
        buttons: ['Découvrir mon portfolio', 'Demander une consultation gratuite'],
      },
      portfolio: {
        title: ['Projets phares'],
        subtitle: 'Mes solutions web et mes projets créatifs.',
        buttons: ['Voir mon portfolio', 'Découvrir mes compétences'],
      },
      blog: {
        title: ['Journal Numérique'],
        subtitle: 'Développement web, défis techniques, et plus encore...',
        buttons: ['Explorer tous les articles', 'Recevoir les nouveautés'],
      },
      about: {
        title: ['Façonner des expériences numériques'],
        subtitle: 'D’autodidacte du code à architecte web',
        buttons: ['Lire mon histoire', 'Voir mon travail en action'],
      },
    },
    home: {
      nowBuilding: {
        title: 'EN COURS DE CRÉATION',
        body: 'L’IA sait écrire un programme d’entraînement correct, et un bon coach connaît l’athlète qu’il a en face de lui, mais les deux se rencontrent rarement. Afitpilot est une plateforme pour les coachs qui comble cet écart : des programmes adaptatifs façonnés par le coach, avec une IA qui suit le rythme de l’athlète semaine après semaine.',
      },
    },
    blog: {
      readMore: 'Lire la suite',
      loading: 'Chargement...',
      empty: 'Aucun article en français pour le moment.',
      showEnglish: 'Voir les articles en anglais',
      searchPlaceholder: 'Rechercher un article...',
      searchLabel: 'Rechercher dans le blog',
      allCategories: 'Tous',
      filterLabel: 'Filtrer par catégorie',
      noResults: 'Aucun article ne correspond à votre recherche.',
      clearFilters: 'Effacer les filtres',
    },
  },
  es: {
    nav: { home: 'INICIO', blog: 'BLOG', portfolio: 'PORTAFOLIO', about: 'SOBRE MÍ' },
    hero: {
      home: {
        title: ['WALTER CLAYTON'],
        subtitle: 'Sitios web que atraen y convierten.',
        buttons: ['Descubrir mi portafolio', 'Solicitar una consulta gratuita'],
      },
      portfolio: {
        title: ['Trabajos destacados'],
        subtitle: 'Mis soluciones web y proyectos creativos.',
        buttons: ['Ver mi portafolio', 'Descubrir mis habilidades'],
      },
      blog: {
        title: ['Diario Digital'],
        subtitle: 'Desarrollo web, retos técnicos y más...',
        buttons: ['Explorar todos los artículos', 'Recibir las novedades'],
      },
      about: {
        title: ['Dando forma a experiencias digitales'],
        subtitle: 'De programador autodidacta a arquitecto web',
        buttons: ['Leer mi historia', 'Ver mi trabajo en acción'],
      },
    },
    home: {
      nowBuilding: {
        title: 'EN DESARROLLO',
        body: 'La IA puede escribir un programa de entrenamiento decente, y un buen entrenador conoce al atleta que tiene delante, pero rara vez se encuentran. Afitpilot es una plataforma para entrenadores que cierra esa brecha: programas adaptativos que el entrenador moldea, con una IA que sigue el ritmo del atleta semana tras semana.',
      },
    },
    blog: {
      readMore: 'Leer más',
      loading: 'Cargando...',
      empty: 'Todavía no hay artículos en español.',
      showEnglish: 'Ver los artículos en inglés',
      searchPlaceholder: 'Buscar artículos...',
      searchLabel: 'Buscar en el blog',
      allCategories: 'Todos',
      filterLabel: 'Filtrar por categoría',
      noResults: 'Ningún artículo coincide con tu búsqueda.',
      clearFilters: 'Borrar filtros',
    },
  },
};

const detectLocale = () => {
  const saved = typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY);
  if (LOCALES.includes(saved)) return saved;
  const browser = (typeof navigator !== 'undefined' && navigator.language || 'en').slice(0, 2);
  return LOCALES.includes(browser) ? browser : 'en';
};

export const locale = ref(detectLocale());

watch(
  locale,
  (value) => {
    localStorage.setItem(STORAGE_KEY, value);
    document.documentElement.lang = value;
  },
  { immediate: true }
);

export const setLocale = (value) => {
  if (LOCALES.includes(value)) locale.value = value;
};

// t('blog.readMore') -> string (falls back to English)
export const t = (key) => {
  const lookup = (lang) => key.split('.').reduce((obj, part) => obj?.[part], messages[lang]);
  return lookup(locale.value) ?? lookup('en') ?? key;
};

export const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString(DATE_LOCALES[locale.value], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

// WordPress (Polylang) does not expose post language through the REST API,
// so the language is read from the category slug suffix: afitpilot-fr, coding-en, ...
// Posts with no language-suffixed category (older posts) are treated as English.
const LANG_SUFFIX = /-(en|fr|es)$/;

export const categoryIdsByLanguage = (categories) => {
  const byLang = { en: [], fr: [], es: [] };
  for (const category of categories) {
    const match = category.slug.match(LANG_SUFFIX);
    if (match) byLang[match[1]].push(category.id);
  }
  return byLang;
};

// Filter pills for one language: its suffixed categories that have posts, shown without the suffix.
export const categoriesForLanguage = (categories, lang) =>
  categories
    .filter((category) => category.slug.match(LANG_SUFFIX)?.[1] === lang && category.count > 0)
    .map((category) => ({
      id: category.id,
      name: category.name.replace(/\s*-(en|fr|es)$/i, ''),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
