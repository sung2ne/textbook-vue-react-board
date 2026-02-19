<template>
  <header class="app-header">
    <router-link to="/posts" class="logo">게시판</router-link>

    <nav>
      <template v-if="authStore.isLoggedIn">
        <span class="username">{{ authStore.user?.username }}님</span>
        <button @click="handleLogout">로그아웃</button>
      </template>
      <template v-else>
        <router-link to="/login">로그인</router-link>
        <router-link to="/register">회원가입</router-link>
      </template>
    </nav>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

function handleLogout() {
  authStore.logout();
  router.push('/posts');
}
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #42b883;
  color: white;
}

.logo {
  font-size: 1.2rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

nav {
  display: flex;
  gap: 16px;
  align-items: center;
}

nav a {
  color: white;
  text-decoration: none;
}

nav button {
  background: transparent;
  border: 1px solid white;
  color: white;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
