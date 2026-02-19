const routes = [
  // ... 기존 라우트

  // 관리자 전용 페이지
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: () => import('@/views/admin/Dashboard.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/users',
    name: 'AdminUsers',
    component: () => import('@/views/admin/UserList.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/posts',
    name: 'AdminPosts',
    component: () => import('@/views/admin/PostList.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  }
];

// 네비게이션 가드 수정
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  // 인증이 필요한 페이지
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next({ path: '/login', query: { redirect: to.fullPath } });
    return;
  }

  // 관리자 권한이 필요한 페이지
  if (to.meta.requiresAdmin && authStore.user?.role !== 'admin') {
    alert('관리자 권한이 필요합니다.');
    next('/posts');
    return;
  }

  // 비로그인만 접근 가능
  if (to.meta.guestOnly && authStore.isLoggedIn) {
    next('/posts');
    return;
  }

  next();
});
