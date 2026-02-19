<template>
  <div class="login-page">
    <h1>로그인</h1>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="username">아이디</label>
        <input
          id="username"
          v-model="form.username"
          type="text"
          required
          placeholder="아이디를 입력하세요"
        />
      </div>

      <div class="form-group">
        <label for="password">비밀번호</label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          required
          placeholder="비밀번호를 입력하세요"
        />
      </div>

      <div v-if="error" class="error">{{ error }}</div>

      <button type="submit" :disabled="submitting">
        {{ submitting ? '로그인 중...' : '로그인' }}
      </button>

      <p class="link">
        계정이 없으신가요?
        <router-link to="/register">회원가입</router-link>
      </p>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const form = reactive({
  username: '',
  password: ''
});

const submitting = ref(false);
const error = ref(null);

async function handleSubmit() {
  submitting.value = true;
  error.value = null;

  const result = await authStore.login(form.username, form.password);

  if (result.success) {
    router.push('/posts');
  } else {
    error.value = result.error;
  }

  submitting.value = false;
}
</script>

<style scoped>
.login-page {
  max-width: 400px;
  margin: 40px auto;
  padding: 20px;
}

.form-group {
  margin-bottom: 16px;
}

label {
  display: block;
  margin-bottom: 8px;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

button {
  width: 100%;
  padding: 12px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background: #ccc;
}

.error {
  color: #e74c3c;
  margin-bottom: 16px;
}

.link {
  text-align: center;
  margin-top: 16px;
}
</style>
