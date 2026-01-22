import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/login',
    component: () => import('@/views/Login.vue'),
  },
  {
    path: '/',
    component: () => import('@/views/Dashboard.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin',
    component: () => import('@/views/Admin.vue'),
    meta: { requiresAuth: true, role: 'admin' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  // ❌ ยังไม่ login
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return '/login'
  }

  // ❌ role ไม่ตรง
  if (to.meta.role && auth.role !== to.meta.role) {
    return '/'
  }

  // ❌ login แล้ว ไม่ให้กลับไป login
  if (to.path === '/login' && auth.isAuthenticated) {
    return '/'
  }
})

export default router
