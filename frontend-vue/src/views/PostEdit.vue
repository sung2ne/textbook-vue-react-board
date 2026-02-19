<template>
  <div class="container py-4" style="max-width: 800px;">
    <h1 class="mb-4">게시글 수정</h1>

    <div v-if="loading" class="text-center py-5 text-muted">불러오는 중...</div>

    <form v-else @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="title" class="form-label">제목</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label for="content" class="form-label">내용</label>
        <textarea
          id="content"
          v-model="form.content"
          class="form-control"
          required
          rows="10"
        ></textarea>
      </div>

      <div v-if="error" class="alert alert-danger">{{ error }}</div>

      <div class="d-flex gap-2 justify-content-end">
        <button type="button" class="btn btn-outline-secondary" @click="goBack">취소</button>
        <button type="submit" class="btn btn-success" :disabled="submitting">
          {{ submitting ? '수정 중...' : '수정' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/api';

const route = useRoute();
const router = useRouter();

const form = reactive({
  title: '',
  content: ''
});

const loading = ref(true);
const submitting = ref(false);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await api.get(`/posts/${route.params.id}`);
    form.title = response.data.title;
    form.content = response.data.content;
  } catch (err) {
    error.value = '게시글을 찾을 수 없습니다.';
  } finally {
    loading.value = false;
  }
});

async function handleSubmit() {
  submitting.value = true;
  error.value = null;

  try {
    const token = localStorage.getItem('token');
    await api.put(`/posts/${route.params.id}`, form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    router.push(`/posts/${route.params.id}`);
  } catch (err) {
    error.value = err.response?.data?.error || '수정에 실패했습니다.';
  } finally {
    submitting.value = false;
  }
}

function goBack() {
  router.back();
}
</script>
