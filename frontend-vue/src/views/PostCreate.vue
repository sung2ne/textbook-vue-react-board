<template>
  <div class="container py-4" style="max-width: 800px;">
    <h1 class="mb-4">게시글 작성</h1>

    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="title" class="form-label">제목</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          class="form-control"
          required
          placeholder="제목을 입력하세요"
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
          placeholder="내용을 입력하세요"
        ></textarea>
      </div>

      <div v-if="error" class="alert alert-danger">{{ error }}</div>

      <div class="d-flex gap-2 justify-content-end">
        <button type="button" class="btn btn-outline-secondary" @click="goBack">취소</button>
        <button type="submit" class="btn btn-success" :disabled="submitting">
          {{ submitting ? '저장 중...' : '저장' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api';

const router = useRouter();

const form = reactive({
  title: '',
  content: ''
});

const submitting = ref(false);
const error = ref(null);

async function handleSubmit() {
  submitting.value = true;
  error.value = null;

  try {
    const token = localStorage.getItem('token');
    if (!token) {
      error.value = '로그인이 필요합니다.';
      return;
    }

    await api.post('/posts', form, {
      headers: { Authorization: `Bearer ${token}` }
    });

    router.push('/posts');
  } catch (err) {
    error.value = err.response?.data?.error || '게시글 작성에 실패했습니다.';
  } finally {
    submitting.value = false;
  }
}

function goBack() {
  router.push('/posts');
}
</script>
