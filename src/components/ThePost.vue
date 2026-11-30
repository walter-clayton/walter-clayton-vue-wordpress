<!-- Single blog post: sand header, article in Lora, comments, then more posts. -->
<template>
  <main>
    <!-- Reading progress: a thin ochre line along the top edge -->
    <div class="fixed inset-x-0 top-0 z-[60] h-[3px] pointer-events-none" aria-hidden="true">
      <div class="h-full origin-left bg-ochre" :style="{ transform: `scaleX(${progress})` }"></div>
    </div>

    <!-- Header -->
    <section class="bg-band pt-[72px]">
      <div class="max-w-[760px] mx-auto px-6 pt-8 md:pt-14 pb-4">
        <RouterLink :to="{ name: 'blog' }" class="back-link rise inline-flex items-center gap-2 font-sans font-bold text-sm text-navy">
          <span class="arrow" aria-hidden="true">←</span> {{ t('hero.blog.title')[0] }}
        </RouterLink>

        <template v-if="post">
          <div class="rise mt-8" style="animation-delay: 60ms">
            <StatusLabel v-if="categoryName" small>{{ categoryName }}</StatusLabel>
          </div>
          <h1 class="rise mt-4 font-sans font-black text-[32px] sm:text-[40px] md:text-[52px] leading-[1.12] tracking-[-0.01em] text-navy" style="animation-delay: 120ms" v-html="post.title.rendered"></h1>
          <p class="rise mt-5 font-lora text-[15px] md:text-base text-navy" style="animation-delay: 180ms">
            <time :datetime="post.date">{{ formatDate(post.date) }}</time>
            <span v-if="authorName"> · {{ authorName }}</span>
            <span> · {{ t('post.readingTime', { n: readingMinutes }) }}</span>
          </p>
        </template>

        <!-- Loading placeholder -->
        <div v-else-if="status === 'loading'" class="mt-8 space-y-4" aria-hidden="true">
          <div class="w-24 h-3 rounded shimmer"></div>
          <div class="w-full h-10 rounded shimmer md:h-12"></div>
          <div class="w-2/3 h-10 rounded shimmer md:h-12"></div>
        </div>
      </div>
    </section>
    <WaveDivider from="band" to="shell" size="lg" />

    <!-- Article -->
    <article v-if="post" class="bg-shell px-6 pb-12 md:pb-16">
      <div class="max-w-[760px] mx-auto">
        <figure v-if="featuredImage.url" class="rise -mt-6 md:-mt-14 mb-10 md:mb-12" style="animation-delay: 240ms">
          <img :src="featuredImage.url" :alt="featuredImage.alt" class="w-full max-h-[460px] object-cover rounded-lg shadow-card" />
        </figure>
        <div class="post-content" v-html="post.content.rendered"></div>
      </div>
    </article>

    <!-- Not found / failed -->
    <section v-else-if="status !== 'loading'" class="bg-shell px-6 pb-16 text-center">
      <p class="font-lora text-lg">{{ status === 'missing' ? t('post.notFound') : t('blog.error') }}</p>
      <RouterLink :to="{ name: 'blog' }" class="mt-6 btn-secondary">{{ t('home.diary.button') }}</RouterLink>
    </section>

    <!-- Comments -->
    <section v-if="post" class="bg-shell px-6 pb-14">
      <div class="max-w-[760px] mx-auto">
        <div class="pt-10 border-t border-band">
          <h2 class="font-sans font-black text-2xl md:text-[28px] text-navy">
            {{ t('post.comments') }} <span v-if="comments.length" class="font-bold text-taupe">· {{ comments.length }}</span>
          </h2>

          <div v-if="comments.length" class="mt-6 space-y-4">
            <CommentThread
              v-for="comment in threadedComments"
              :key="comment.id"
              :comment="comment"
              :replying-to="replyingTo"
              :comment-success="commentSuccess"
              :comment-error="commentError"
              :new-comment="newComment"
              :captcha="captcha"
              :honeypot="honeypot"
              :is-submitting="isSubmitting"
              @reply="startReply"
              @cancel-reply="cancelReply"
              @submit="submitComment"
              @update:honeypot="honeypot = $event"
              @like="handleCommentLike"
            />
          </div>
          <p v-else class="mt-4 font-lora text-taupe">{{ t('post.noComments') }}</p>

          <div v-if="!replyingTo" id="main-comment-form" class="p-6 mt-8 md:p-8 bg-paper rounded-[20px] shadow-card-sm">
            <h3 class="mb-5 font-sans font-extrabold text-xl text-navy">{{ t('post.leaveComment') }}</h3>
            <CommentForm
              :comment-success="commentSuccess"
              :comment-error="commentError"
              :new-comment="newComment"
              :captcha="captcha"
              :honeypot="honeypot"
              :is-submitting="isSubmitting"
              @update:honeypot="honeypot = $event"
              @submit="submitComment"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- More posts -->
    <template v-if="post">
      <WaveDivider from="shell" to="band" flip />
      <div class="bg-band h-6 md:h-10"></div>
      <WaveDivider from="band" to="shell" />
      <DiarySection :title="t('post.more')" :exclude-slug="post.slug" />
    </template>

    <BackToTop />
    <FooterComponent />
  </main>
</template>

<script setup>
import { ref, computed, reactive, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import { WP_API_BASE } from '@/config';
import CommentThread from '@/components/CommentThread.vue';
import CommentForm from '@/components/CommentForm.vue';
import DiarySection from '@/components/DiarySection.vue';
import FooterComponent from '@/components/FooterComponent.vue';
import StatusLabel from '@/components/ui/StatusLabel.vue';
import WaveDivider from '@/components/ui/WaveDivider.vue';
import BackToTop from '@/components/ui/BackToTop.vue';
import { t, formatDate } from '@/i18n';
import { setPageMeta } from '@/seo';

const route = useRoute();
const post = ref(null);
const status = ref('loading'); // loading | ready | missing | error
const authorName = ref('');
const categories = ref([]);
const featuredImage = ref({ url: '', alt: '' });
const progress = ref(0);

const comments = ref([]);
const newComment = reactive({ author: '', content: '', email: '' });
const isSubmitting = ref(false);
const commentError = ref('');
const commentSuccess = ref('');
const honeypot = ref(''); // anti-spam: bots fill hidden fields
const captcha = reactive({ num1: 0, num2: 0, userAnswer: '', correctAnswer: 0 });
const replyingTo = ref(null);

const stripTags = (html) => html.replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, ' ').trim();

const categoryName = computed(() => (categories.value[0]?.name || '').replace(/\s*-(en|fr|es)$/i, ''));
const readingMinutes = computed(() => {
  const words = stripTags(post.value?.content.rendered || '').split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
});

const fetchPost = async (slug) => {
  status.value = 'loading';
  post.value = null;
  comments.value = [];
  replyingTo.value = null;
  try {
    const response = await axios.get(`${WP_API_BASE}/posts`, { params: { slug, _embed: true } });
    const data = response.data[0];
    if (!data) {
      status.value = 'missing';
      return;
    }

    const media = data._embedded?.['wp:featuredmedia']?.[0];
    featuredImage.value = media
      ? {
          url: media.source_url || media.media_details?.sizes?.large?.source_url || '',
          alt: media.alt_text || stripTags(data.title.rendered),
        }
      : { url: '', alt: '' };
    authorName.value = data._embedded?.author?.[0]?.name || '';
    categories.value = data._embedded?.['wp:term']?.find((terms) => terms[0]?.taxonomy === 'category') || [];

    post.value = data;
    status.value = 'ready';
    setPageMeta({
      title: stripTags(data.title.rendered),
      description: stripTags(data.excerpt.rendered).slice(0, 200),
      image: featuredImage.value.url || undefined,
      type: 'article',
    });
    generateCaptcha();
    await fetchComments(data.id);
  } catch (error) {
    console.error(`Error fetching post with slug ${slug}:`, error);
    status.value = 'error';
  }
};

const fetchComments = async (postId) => {
  try {
    const response = await axios.get(`${WP_API_BASE}/comments`, {
      params: { post: postId, order: 'asc', orderby: 'date', per_page: 100 },
    });
    const liked = JSON.parse(localStorage.getItem('likedComments') || '[]');
    comments.value = response.data.map((comment) => ({ ...comment, hasLiked: liked.includes(comment.id) }));
  } catch (error) {
    console.error('Error fetching comments:', error);
  }
};

const generateCaptcha = () => {
  captcha.num1 = Math.floor(Math.random() * 10);
  captcha.num2 = Math.floor(Math.random() * 10);
  captcha.correctAnswer = captcha.num1 + captcha.num2;
  captcha.userAnswer = '';
};

const startReply = async (commentId, name) => {
  replyingTo.value = { id: commentId, authorName: name };
  await nextTick();
  document.getElementById(`comment-${commentId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

const cancelReply = () => {
  replyingTo.value = null;
};

// Comments go to WordPress without credentials: the browser must never hold a WordPress password.
// If WordPress refuses anonymous comments, the error message from WordPress is shown.
const submitComment = async () => {
  if (honeypot.value) {
    commentSuccess.value = t('commentForm.success'); // pretend it worked for bots
    return;
  }
  if (!newComment.content || !newComment.author) {
    commentError.value = t('commentForm.required');
    return;
  }
  if (parseInt(captcha.userAnswer, 10) !== captcha.correctAnswer) {
    commentError.value = t('commentForm.wrongCaptcha');
    generateCaptcha();
    return;
  }

  isSubmitting.value = true;
  commentError.value = '';
  try {
    await axios.post(`${WP_API_BASE}/comments`, {
      post: post.value.id,
      parent: replyingTo.value?.id || 0,
      author_name: newComment.author,
      author_email: newComment.email || 'anonymous@example.com',
      content: newComment.content,
    });
    Object.assign(newComment, { author: '', email: '', content: '' });
    honeypot.value = '';
    replyingTo.value = null;
    commentSuccess.value = t('commentForm.success');
    await fetchComments(post.value.id);
    generateCaptcha();
    setTimeout(() => (commentSuccess.value = ''), 3000);
  } catch (error) {
    console.error('Comment submission error:', error);
    commentError.value = error.response?.data?.message || t('commentForm.error');
  } finally {
    isSubmitting.value = false;
  }
};

// Nest replies under their parent comment.
const threadedComments = computed(() => {
  const byId = new Map(comments.value.map((comment) => [comment.id, { ...comment, replies: [] }]));
  const roots = [];
  for (const comment of byId.values()) {
    const parent = comment.parent && byId.get(comment.parent);
    if (parent) parent.replies.push(comment);
    else roots.push(comment);
  }
  return roots;
});

const handleCommentLike = ({ commentId, likes }) => {
  comments.value = comments.value.map((comment) =>
    comment.id === commentId ? { ...comment, meta: { ...comment.meta, likes_count: likes }, hasLiked: true } : comment
  );
  const liked = JSON.parse(localStorage.getItem('likedComments') || '[]');
  if (!liked.includes(commentId)) localStorage.setItem('likedComments', JSON.stringify([...liked, commentId]));
};

const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
};

// Opening another post from "More from the diary" reuses this page, so watch the slug.
watch(() => route.params.slug, (slug) => slug && fetchPost(slug), { immediate: true });

onMounted(() => window.addEventListener('scroll', updateProgress, { passive: true }));
onBeforeUnmount(() => window.removeEventListener('scroll', updateProgress));
</script>

<style scoped>
.back-link .arrow {
  display: inline-block;
  transition: transform 0.3s;
}
.back-link:hover .arrow {
  transform: translateX(-4px);
}

.shimmer {
  background: linear-gradient(90deg, rgba(254, 254, 253, 0.35) 25%, rgba(254, 254, 253, 0.75) 50%, rgba(254, 254, 253, 0.35) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite linear;
}
@keyframes shimmer {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}

/* WordPress post body */
.post-content {
  font-family: Lora, Georgia, serif;
  font-size: 18px;
  line-height: 1.8;
  color: #202733;
  overflow-wrap: break-word;
}
@media (min-width: 768px) {
  .post-content {
    font-size: 19px;
  }
}
.post-content :deep(p) {
  margin-bottom: 1.4em;
}
.post-content :deep(h1),
.post-content :deep(h2),
.post-content :deep(h3),
.post-content :deep(h4) {
  font-family: 'Nunito Sans', system-ui, sans-serif;
  font-weight: 800;
  line-height: 1.25;
  margin: 2em 0 0.7em;
}
.post-content :deep(h2) { font-size: 1.55em; }
.post-content :deep(h3) { font-size: 1.3em; }
.post-content :deep(h4) { font-size: 1.1em; }
.post-content :deep(a) {
  color: #507a95;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
.post-content :deep(a:hover) {
  color: #202733;
}
.post-content :deep(strong) {
  font-weight: 600;
}
.post-content :deep(ul),
.post-content :deep(ol) {
  margin: 0 0 1.4em;
  padding-left: 1.4em;
}
.post-content :deep(ul) { list-style: disc; }
.post-content :deep(ol) { list-style: decimal; }
.post-content :deep(li) {
  margin-bottom: 0.4em;
}
.post-content :deep(li::marker) {
  color: #837d74;
}
.post-content :deep(blockquote) {
  margin: 1.8em 0;
  padding: 0.2em 0 0.2em 1.2em;
  border-left: 4px solid #d4cabc;
  font-style: italic;
  font-size: 1.1em;
}
.post-content :deep(img) {
  max-width: 100%;
  height: auto;
  margin: 1.8em auto;
  border-radius: 8px;
}
.post-content :deep(figure) {
  margin: 1.8em 0;
}
.post-content :deep(figcaption) {
  font-size: 14px;
  color: #837d74;
  text-align: center;
  margin-top: -1em;
}
.post-content :deep(hr) {
  margin: 2.5em auto;
  width: 120px;
  border: 0;
  border-top: 8px solid #d4cabc;
  border-radius: 4px;
}
.post-content :deep(code) {
  font-size: 0.85em;
  background: #e2ddd0;
  padding: 0.1em 0.35em;
  border-radius: 4px;
}
.post-content :deep(pre) {
  margin: 1.8em 0;
  padding: 1.2em;
  overflow-x: auto;
  background: #202733;
  color: #fefefd;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.6;
}
.post-content :deep(pre code) {
  background: none;
  padding: 0;
  color: inherit;
}
/* Wide tables scroll sideways on phones instead of breaking the layout */
.post-content :deep(table) {
  display: block;
  width: 100%;
  overflow-x: auto;
  margin: 1.8em 0;
  border-collapse: collapse;
  font-size: 16px;
}
.post-content :deep(th),
.post-content :deep(td) {
  padding: 0.6em 0.9em;
  border: 1px solid #d4cabc;
  text-align: left;
}
.post-content :deep(th) {
  background: #e2ddd0;
  font-family: 'Nunito Sans', system-ui, sans-serif;
  font-weight: 700;
}
.post-content :deep(iframe),
.post-content :deep(video) {
  max-width: 100%;
}
</style>
