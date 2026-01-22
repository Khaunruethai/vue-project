import { defineStore } from 'pinia'
import api from '@/services/api'

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    stats: null,
    loading: false,
  }),

  actions: {
    async fetchStats() {
      this.loading = true
      try {
        const res = await api.get('/dashboard/stats')
        this.stats = res.data
      } finally {
        this.loading = false
      }
    },
  },
})
