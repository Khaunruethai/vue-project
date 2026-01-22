import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    role: (state) => state.user?.role || null,
  },

  actions: {
    // 🔸 fake login (เปลี่ยนเป็น API ได้ทันที)
    async login({ email, password }) {
      // mock user
      if (email === 'admin@test.com' && password === '1234') {
        this.user = { name: 'Admin', role: 'admin' }
        this.token = 'fake-admin-token'
        return true
      }

      if (email === 'staff@test.com' && password === '1234') {
        this.user = { name: 'Staff', role: 'staff' }
        this.token = 'fake-staff-token'
        return true
      }

      return false
    },

    logout() {
      this.user = null
      this.token = null
    },
  },
})
