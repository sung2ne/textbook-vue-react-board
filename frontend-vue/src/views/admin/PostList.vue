<template>
  <div class="container py-4" style="max-width: 900px;">
    <h1>게시글 관리</h1>

    <div v-if="loading" class="text-center py-5 text-muted">불러오는 중...</div>
    <div v-else-if="error" class="alert alert-danger">{{ error }}</div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>제목</th>
          <th>작성자</th>
          <th>작성일</th>
          <th>관리</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="post in posts" :key="post.id">
          <td>{{ post.id }}</td>
          <td>
            <router-link :to="`/posts/${post.id}`">
              {{ post.title }}
            </router-link>
          </td>
          <td>{{ post.author || '(탈퇴회원)' }}</td>
          <td>{{ formatDate(post.created_at) }}</td>
          <td>
            <button class="btn btn-danger btn-sm" @click="handleDelete(post)">
              삭제
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <p class="text-end text-muted mt-3">총 {{ posts.length }}개</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '@/api';

const posts = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await api.get('/admin/posts');
    posts.value = response.data;
  } catch (err) {
    error.value = err.response?.data?.error || '게시글 목록을 불러올 수 없습니다.';
  } finally {
    loading.value = false;
  }
});

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('ko-KR');
}

async function handleDelete(post) {
  if (!confirm(`'${post.title}' 게시글을 정말 삭제하시겠습니까?`)) {
    return;
  }

  try {
    await api.delete(`/admin/posts/${post.id}`);
    posts.value = posts.value.filter(p => p.id !== post.id);
    alert('게시글이 삭제되었습니다.');
  } catch (err) {
    alert(err.response?.data?.error || '게시글 삭제에 실패했습니다.');
  }
}
</script>
