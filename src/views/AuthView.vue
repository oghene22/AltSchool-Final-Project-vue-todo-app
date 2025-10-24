<script setup>
import { ref } from 'vue'
import { supabase } from '../supabase'
import {
  NLayout,
  NCard,
  NInput,
  NButton,
  NSpace,
  NH2,
  useMessage,
} from 'naive-ui'
import { useRouter } from 'vue-router'

const loading = ref(false)
const email = ref('')
const password = ref('')
const message = useMessage()
const router = useRouter()

const handleLogin = async () => {
  try {
    loading.value = true
    const { error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })
    if (error) throw error

    router.push('/')

  } catch (error) {
    message.error(error.message)
  } finally {
    loading.value = false
  }
}

const handleSignUp = async () => {
  try {
    loading.value = true
    const { error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
    })
    if (error) throw error
    // The route guard will see the new user and redirect

  } catch (error) {
    message.error(error.message)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <n-layout style="padding: 100px 20px; min-height: 100vh;">
    <n-card
      title="Welcome to Todo App"
      style="max-width: 500px; margin: auto;"
    >
      <n-h2>Log in or sign up</n-h2>
      <n-space vertical>
        <n-input
          v-model:value="email"
          placeholder="Your Email"
          size="large"
          @keyup.enter="handleLogin"
        />
        <n-input
          v-model:value="password"
          type="password"
          placeholder="Your Password"
          size="large"
          @keyup.enter="handleLogin"
        />
        <n-space>
          <n-button
            type="primary"
            size="large"
            @click="handleLogin"
            :loading="loading"
          >
            Log In
          </n-button>
          <n-button size="large" @click="handleSignUp" :loading="loading">
            Sign Up
          </n-button>
        </n-space>
      </n-space>
    </n-card>
  </n-layout>
</template>
