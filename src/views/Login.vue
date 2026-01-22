<template>
  <v-container class="login-page" fluid>
    <div class="login-card">
      <!-- Header -->
      <div class="login-header">
        <v-btn icon class="back-btn">
          <v-icon>mdi-arrow-left</v-icon>
        </v-btn>
      </div>

      <!-- Content -->
      <div class="login-content">
        <h1>Welcome back</h1>

        <v-text-field
          v-model="email"
          label="Email"
          variant="outlined"
          class="mb-4"
        />

        <v-text-field
          v-model="password"
          label="Password"
          type="password"
          variant="outlined"
          class="mb-2"
        />

        <div class="login-options">
          <v-checkbox
            v-model="remember"
            label="Remember me"
            density="compact"
          />
          <a href="#">Forgot password?</a>
        </div>

        <v-btn
          color="primary"
          size="large"
          block
          class="mt-4"
          @click="handleLogin"
        >
          Sign in
        </v-btn>

        <p class="divider">Sign in with</p>

        <div class="social-login">
          <v-btn icon><v-icon>mdi-facebook</v-icon></v-btn>
          <v-btn icon><v-icon>mdi-twitter</v-icon></v-btn>
          <v-btn icon><v-icon>mdi-google</v-icon></v-btn>
          <v-btn icon><v-icon>mdi-apple</v-icon></v-btn>
        </div>

        <p class="signup">
          Don’t have an account?
          <a href="#">Sign up</a>
        </p>
      </div>
    </div>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const email = ref('')
const password = ref('')
const remember = ref(false)

const auth = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
  const success = await auth.login({
    email: email.value,
    password: password.value,
  })

  if (success) {
    router.push('/')
  }
}
</script>

<style lang="scss">
@use '@/assets/style/login.scss';
</style>
