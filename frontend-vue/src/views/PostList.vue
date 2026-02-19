<template>
  <div class="post-list">
    <h1>게시판</h1>

    <!-- 로딩 상태 -->
    <div v-if="loading" class="loading">
      불러오는 중...
    </div>

    <!-- 에러 상태 -->
    <div v-else-if="error" class="error">
      {{ error }}
    </div>

    <!-- 게시글 목록 -->
    <div v-else>
      <div v-if="posts.length === 0" class="empty">
        게시글이 없습니다.
      </div>

      <div v-else class="posts">
        <article
          v-for="post in posts"
          :key="post.id"
          class="post-card"
          @click="goToDetail(post.id)"
        >
          <h2>{{ post.title }}</h2>
          <p class="meta">
            <span class="author">{{ post.author }}</span>
            <span class="date">{{ formatDate(post.created_at) }}</span>
          </p>
          <p class="content">{{ truncate(post.content, 100) }}</p>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api';

const router = useRouter();

const posts = ref([]);
const loading = ref(true);
const error = ref(null);

// 컴포넌트가 마운트될 때 데이터 로드
onMounted(async () => {
  await fetchPosts();
});

async function fetchPosts() {
  loading.value = true;
  error.value = null;

  try {
    const response = await api.get('/posts');
    posts.value = response.data;
  } catch (err) {
    error.value = '게시글을 불러오는데 실패했습니다.';
    console.error('API 오류:', err);
  } finally {
    loading.value = false;
  }
}

function goToDetail(id) {
  router.push(`/posts/${id}`);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('ko-KR');
}

function truncate(text, length) {
  if (text.length <= length) return text;
  return text.slice(0, length) + '...';
}
</script>

<style scoped>
.post-list {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.loading, .error, .empty {
  text-align: center;
  padding: 40px;
  color: #666;
}

.error {
  color: #e74c3c;
}

.post-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.post-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.post-card h2 {
  margin: 0 0 8px 0;
  font-size: 1.2rem;
}

.meta {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 8px;
}

.meta .author {
  margin-right: 12px;
}

.content {
  color: #333;
  line-height: 1.5;
}
</style>
