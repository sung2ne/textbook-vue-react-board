<template>
  <div class="container py-4" style="max-width: 400px;">
    <h1>회원가입</h1>

    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="username" class="form-label">아이디</label>
        <input
          id="username"
          v-model="form.username"
          type="text"
          class="form-control"
          required
          minlength="3"
          placeholder="3자 이상 입력하세요"
          @blur="validateUsername"
        />
        <div v-if="errors.username" class="text-danger small mt-1">
          {{ errors.username }}
        </div>
      </div>

      <div class="mb-3">
        <label for="password" class="form-label">비밀번호</label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          class="form-control"
          required
          minlength="4"
          placeholder="4자 이상 입력하세요"
          @blur="validatePassword"
        />
        <div v-if="errors.password" class="text-danger small mt-1">
          {{ errors.password }}
        </div>
      </div>

      <div class="mb-3">
        <label for="passwordConfirm" class="form-label">비밀번호 확인</label>
        <input
          id="passwordConfirm"
          v-model="form.passwordConfirm"
          type="password"
          class="form-control"
          required
          placeholder="비밀번호를 다시 입력하세요"
          @blur="validatePasswordConfirm"
        />
        <div v-if="errors.passwordConfirm" class="text-danger small mt-1">
          {{ errors.passwordConfirm }}
        </div>
      </div>

      <div v-if="error" class="alert alert-danger">{{ error }}</div>

      <button type="submit" class="btn btn-success w-100" :disabled="submitting || !isValid">
        {{ submitting ? '가입 중...' : '회원가입' }}
      </button>

      <p class="text-center mt-3">
        이미 계정이 있으신가요?
        <router-link to="/login">로그인</router-link>
      </p>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api';

const router = useRouter();

const form = reactive({
  username: '',
  password: '',
  passwordConfirm: ''
});

const errors = reactive({
  username: '',
  password: '',
  passwordConfirm: ''
});

const submitting = ref(false);
const error = ref(null);

// 유효성 검사 함수들
function validateUsername() {
  if (form.username.length < 3) {
    errors.username = '아이디는 3자 이상이어야 합니다.';
  } else {
    errors.username = '';
  }
}

function validatePassword() {
  if (form.password.length < 4) {
    errors.password = '비밀번호는 4자 이상이어야 합니다.';
  } else {
    errors.password = '';
  }
}

function validatePasswordConfirm() {
  if (form.password !== form.passwordConfirm) {
    errors.passwordConfirm = '비밀번호가 일치하지 않습니다.';
  } else {
    errors.passwordConfirm = '';
  }
}

// 폼 유효성 검사
const isValid = computed(() => {
  return (
    form.username.length >= 3 &&
    form.password.length >= 4 &&
    form.password === form.passwordConfirm &&
    !errors.username &&
    !errors.password &&
    !errors.passwordConfirm
  );
});

async function handleSubmit() {
  // 모든 필드 검증
  validateUsername();
  validatePassword();
  validatePasswordConfirm();

  if (!isValid.value) return;

  submitting.value = true;
  error.value = null;

  try {
    await api.post('/auth/register', {
      username: form.username,
      password: form.password
    });

    alert('회원가입이 완료되었습니다. 로그인해주세요.');
    router.push('/login');
  } catch (err) {
    error.value = err.response?.data?.error || '회원가입에 실패했습니다.';
  } finally {
    submitting.value = false;
  }
}
</script>
