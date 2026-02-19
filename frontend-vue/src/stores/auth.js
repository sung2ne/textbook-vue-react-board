import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import api from '@/api';

export const useAuthStore = defineStore('auth', () => {
  // 상태
  const user = ref(null);
  const token = ref(localStorage.getItem('token') || null);

  // 계산된 속성
  const isLoggedIn = computed(() => !!token.value);

  // 액션
  async function login(username, password) {
    try {
      const response = await api.post('/auth/login', { username, password });
      token.value = response.data.token;
      user.value = response.data.user;
      localStorage.setItem('token', token.value);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || '로그인에 실패했습니다.'
      };
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('token');
  }

  async function fetchUser() {
    if (!token.value) return;

    try {
      const response = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${token.value}` }
      });
      user.value = response.data;
    } catch (error) {
      // 토큰 만료 등
      logout();
    }
  }

  // 앱 시작 시 사용자 정보 로드
  if (token.value) {
    fetchUser();
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    logout,
    fetchUser
  };
});
