<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true

  try {
    await authStore.register(email.value, password.value)
    router.push({ name: 'home' })
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-md rounded-lg bg-white p-6 shadow">
    <h2 class="mb-6 text-2xl font-bold">Create Account</h2>

    <form class="space-y-4" @submit.prevent="submit">
      <div>
        <label class="mb-1 block text-sm text-gray-700">Email</label>
        <input v-model="email" type="email" required class="w-full rounded border px-3 py-2" />
      </div>
      <div>
        <label class="mb-1 block text-sm text-gray-700">Password</label>
        <input
          v-model="password"
          type="password"
          minlength="6"
          required
          class="w-full rounded border px-3 py-2"
        />
      </div>

      <p v-if="error" class="text-sm text-red-600">{{ error }}</p>

      <button
        :disabled="loading"
        class="w-full rounded bg-indigo-600 px-3 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {{ loading ? 'Creating...' : 'Create account' }}
      </button>
    </form>

    <p class="mt-4 text-sm text-gray-600">
      Already have an account?
      <RouterLink class="text-indigo-600 hover:underline" :to="{ name: 'login' }">Sign in</RouterLink>
    </p>
  </section>
</template>
