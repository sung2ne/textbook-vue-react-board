<template>
  <div class="container py-4" style="max-width: 800px;">
    <div v-if="loading" class="text-center py-5 text-muted">불러오는 중...</div>
    <div v-else-if="error" class="text-center py-5 text-danger">{{ error }}</div>

    <article v-else-if="post" class="card">
      <div class="card-header">
        <h1 class="h3 mb-2">{{ post.title }}</h1>
        <p class="text-muted small mb-0">
          <span class="me-3">{{ post.author }}</span>
          <span>{{ formatDate(post.created_at) }}</span>
        </p>
      </div>

      <div class="card-body" style="white-space: pre-wrap; line-height: 1.8;">
        {{ post.content }}
      </div>

      <div class="card-footer">
        <button class="btn btn-outline-secondary" @click="goBack">목록</button>
      </div>
    </article>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/api';

const route = useRoute();
const router = useRouter();

const post = ref(null);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  const id = route.params.id;
  try {
    const response = await api.get(`/posts/${id}`);
    post.value = response.data;
  } catch (err) {
    error.value = '게시글을 찾을 수 없습니다.';
  } finally {
    loading.value = false;
  }
});

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('ko-KR');
}

function goBack() {
  router.push('/posts');
}
</script>
