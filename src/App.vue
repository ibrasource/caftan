<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const authStore = useAuthStore()
authStore.init()
const router = useRouter()

const userEmail = computed(() => authStore.user?.email ?? 'Guest')

async function handleLogout() {
  await authStore.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b bg-white">
      <div class="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <h1 class="text-xl font-semibold text-indigo-600">Kaftan</h1>
        <div class="flex items-center gap-3 text-sm">
          <span class="text-gray-600">{{ userEmail }}</span>
          <button
            v-if="authStore.isAuthenticated"
            class="rounded bg-indigo-600 px-3 py-1.5 font-medium text-white hover:bg-indigo-700"
            @click="handleLogout"
          >
            Logout
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-4xl px-4 py-8">
      <router-view />
    </main>
  </div>
</template>
