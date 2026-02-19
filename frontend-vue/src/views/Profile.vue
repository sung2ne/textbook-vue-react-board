<template>
  <div class="container py-4" style="max-width: 600px;">
    <h1>내 프로필</h1>

    <div v-if="authStore.user" class="card mb-4">
      <div class="card-body d-flex align-items-center gap-3">
        <div
          class="rounded-circle bg-success text-white d-flex align-items-center justify-content-center"
          style="width: 80px; height: 80px; font-size: 2rem; font-weight: bold;"
        >
          {{ authStore.user.username.charAt(0).toUpperCase() }}
        </div>

        <div>
          <h2 class="mb-1">{{ authStore.user.username }}</h2>
          <p class="text-muted mb-0">
            가입일: {{ formatDate(authStore.user.created_at) }}
          </p>
        </div>
      </div>
    </div>

    <section>
      <h3 class="mb-3">내가 작성한 글</h3>
      <div v-if="loading" class="text-center py-5 text-muted">불러오는 중...</div>
      <ul v-else-if="myPosts.length > 0" class="list-group">
        <li v-for="post in myPosts" :key="post.id" class="list-group-item d-flex justify-content-between align-items-center">
          <router-link :to="`/posts/${post.id}`">
            {{ post.title }}
          </router-link>
          <span class="text-muted small">{{ formatDate(post.created_at) }}</span>
        </li>
      </ul>
      <p v-else class="text-muted text-center py-4">작성한 글이 없습니다.</p>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import api from '@/api';

const authStore = useAuthStore();

const myPosts = ref([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const response = await api.get('/posts');
    // 현재 사용자가 작성한 글만 필터링
    myPosts.value = response.data.filter(
      post => post.author === authStore.user?.username
    );
  } catch (err) {
    console.error('게시글 로드 실패:', err);
  } finally {
    loading.value = false;
  }
});

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('ko-KR');
}
</script>
