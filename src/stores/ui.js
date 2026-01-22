import { defineStore } from 'pinia'

export const useUIStore = defineStore('ui', {
  state: () => ({
    theme: 'light', // light | dark
    language: 'en', // en | th
    sidebarOpen: true,
  }),

  actions: {
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
    },

    setLanguage(lang) {
      this.language = lang
    },

    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen
    },
  },
})
