<template>
  <div class="container py-4" style="max-width: 900px;">
    <h1>회원 관리</h1>

    <div v-if="loading" class="text-center py-5 text-muted">불러오는 중...</div>
    <div v-else-if="error" class="alert alert-danger">{{ error }}</div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>아이디</th>
          <th>역할</th>
          <th>가입일</th>
          <th>관리</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td>
            <span :class="['badge', user.role === 'admin' ? 'bg-danger' : 'bg-primary']">
              {{ user.role === 'admin' ? '관리자' : '일반' }}
            </span>
          </td>
          <td>{{ formatDate(user.created_at) }}</td>
          <td>
            <button
              v-if="user.role !== 'admin'"
              class="btn btn-danger btn-sm"
              @click="handleDelete(user)"
            >
              삭제
            </button>
            <span v-else class="text-muted">-</span>
          </td>
        </tr>
      </tbody>
    </table>

    <p class="text-end text-muted mt-3">총 {{ users.length }}명</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '@/api';

const users = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await api.get('/admin/users');
    users.value = response.data;
  } catch (err) {
    error.value = err.response?.data?.error || '회원 목록을 불러올 수 없습니다.';
  } finally {
    loading.value = false;
  }
});

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('ko-KR');
}

async function handleDelete(user) {
  if (!confirm(`'${user.username}' 회원을 정말 삭제하시겠습니까?\n해당 회원의 게시글도 함께 삭제됩니다.`)) {
    return;
  }

  try {
    await api.delete(`/admin/users/${user.id}`);
    users.value = users.value.filter(u => u.id !== user.id);
    alert('회원이 삭제되었습니다.');
  } catch (err) {
    alert(err.response?.data?.error || '회원 삭제에 실패했습니다.');
  }
}
</script>
