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
    common: { loading: 'Loading...', top: 'Top', goToTop: 'Go to top' },
    footer: { rights: 'All Rights Reserved' },
    comingSoon: {
      title: 'Coming Soon!',
      body: 'The feature is currently under construction.',
      follow: 'Follow my progress on',
      close: 'Close',
    },
    post: {
      writtenBy: 'Written by',
      comments: 'Comments',
      noComments: 'No comments yet. Be the first to comment!',
      leaveComment: 'Leave a Comment',
      reply: 'Reply',
      replyTo: 'Reply to',
      cancelReply: 'Cancel reply',
      likes: 'likes',
    },
    commentForm: {
      name: 'Name',
      email: 'Email (optional)',
      emailHint: '- for notifications of replies',
      comment: 'Comment',
      captcha: "Please solve this math problem to prove you're human",
      submit: 'Submit Comment',
      submitting: 'Submitting...',
      success: 'Comment submitted successfully!',
      required: 'Please fill in the required fields',
      wrongCaptcha: 'Incorrect math answer. Please try again.',
      error: 'Error submitting comment. Please try again.',
    },
    home: {
      myWork: {
        title: 'MY WORK',
        subtitle: 'This section highlights both my personal initiatives and professional projects.',
        button: 'Go to All Projects',
        empty: 'No projects available',
        loading: 'Loading projects...',
      },
      nowBuilding: {
        title: 'NOW BUILDING',
        body: 'AI can write a decent training program, and a good coach knows the athlete in front of them, but the two rarely meet. Afitpilot is a platform for coaches that closes that gap: adaptive programs the coach shapes, with AI that keeps up with the athlete week after week.',
      },
    },
    blog: {
      readMore: 'Read',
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
    common: { loading: 'Chargement...', top: 'Haut', goToTop: 'Retour en haut' },
    footer: { rights: 'Tous droits réservés' },
    comingSoon: {
      title: 'Bientôt disponible !',
      body: 'Cette fonctionnalité est en cours de construction.',
      follow: 'Suivez mes progrès sur',
      close: 'Fermer',
    },
    post: {
      writtenBy: 'Écrit par',
      comments: 'Commentaires',
      noComments: 'Aucun commentaire pour le moment. Soyez le premier à commenter !',
      leaveComment: 'Laisser un commentaire',
      reply: 'Répondre',
      replyTo: 'Répondre à',
      cancelReply: 'Annuler la réponse',
      likes: 'j’aime',
    },
    commentForm: {
      name: 'Nom',
      email: 'E-mail (facultatif)',
      emailHint: '- pour être averti des réponses',
      comment: 'Commentaire',
      captcha: 'Résolvez ce calcul pour prouver que vous êtes humain',
      submit: 'Envoyer le commentaire',
      submitting: 'Envoi en cours...',
      success: 'Commentaire envoyé avec succès !',
      required: 'Veuillez remplir les champs obligatoires',
      wrongCaptcha: 'Réponse incorrecte. Veuillez réessayer.',
      error: 'Erreur lors de l’envoi du commentaire. Veuillez réessayer.',
    },
    home: {
      myWork: {
        title: 'MES PROJETS',
        subtitle: 'Cette section présente mes initiatives personnelles et mes projets professionnels.',
        button: 'Voir tous les projets',
        empty: 'Aucun projet disponible',
        loading: 'Chargement des projets...',
      },
      nowBuilding: {
        title: 'EN COURS DE CRÉATION',
        body: 'L’IA sait écrire un programme d’entraînement correct, et un bon coach connaît l’athlète qu’il a en face de lui, mais les deux se rencontrent rarement. Afitpilot est une plateforme pour les coachs qui comble cet écart : des programmes adaptatifs façonnés par le coach, avec une IA qui suit le rythme de l’athlète semaine après semaine.',
      },
    },
    blog: {
      readMore: 'Lire',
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
    common: { loading: 'Cargando...', top: 'Arriba', goToTop: 'Volver arriba' },
    footer: { rights: 'Todos los derechos reservados' },
    comingSoon: {
      title: '¡Próximamente!',
      body: 'Esta función está en construcción.',
      follow: 'Sigue mi progreso en',
      close: 'Cerrar',
    },
    post: {
      writtenBy: 'Escrito por',
      comments: 'Comentarios',
      noComments: 'Todavía no hay comentarios. ¡Sé el primero en comentar!',
      leaveComment: 'Deja un comentario',
      reply: 'Responder',
      replyTo: 'Responder a',
      cancelReply: 'Cancelar respuesta',
      likes: 'me gusta',
    },
    commentForm: {
      name: 'Nombre',
      email: 'Correo electrónico (opcional)',
      emailHint: '- para recibir avisos de respuestas',
      comment: 'Comentario',
      captcha: 'Resuelve esta operación para demostrar que eres humano',
      submit: 'Enviar comentario',
      submitting: 'Enviando...',
      success: '¡Comentario enviado correctamente!',
      required: 'Por favor, rellena los campos obligatorios',
      wrongCaptcha: 'Respuesta incorrecta. Inténtalo de nuevo.',
      error: 'Error al enviar el comentario. Inténtalo de nuevo.',
    },
    home: {
      myWork: {
        title: 'MI TRABAJO',
        subtitle: 'Esta sección muestra tanto mis iniciativas personales como mis proyectos profesionales.',
        button: 'Ver todos los proyectos',
        empty: 'No hay proyectos disponibles',
        loading: 'Cargando proyectos...',
      },
      nowBuilding: {
        title: 'EN DESARROLLO',
        body: 'La IA puede escribir un programa de entrenamiento decente, y un buen entrenador conoce al atleta que tiene delante, pero rara vez se encuentran. Afitpilot es una plataforma para entrenadores que cierra esa brecha: programas adaptativos que el entrenador moldea, con una IA que sigue el ritmo del atleta semana tras semana.',
      },
    },
    blog: {
      readMore: 'Leer',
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
