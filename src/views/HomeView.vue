<script setup>
import { ref } from 'vue'
import { uploadToImgur } from '../services/imgur'

const imageUrl = ref('')
const uploadError = ref('')
const uploadLoading = ref(false)

async function onFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) return

  uploadError.value = ''
  uploadLoading.value = true

  try {
    const clientId = import.meta.env.VITE_IMGUR_CLIENT_ID
    imageUrl.value = await uploadToImgur(file, clientId)
  } catch (err) {
    uploadError.value = err.message
  } finally {
    uploadLoading.value = false
  }
}
</script>

<template>
  <section class="space-y-5">
    <div class="rounded-lg bg-white p-6 shadow">
      <h2 class="mb-2 text-xl font-semibold">Welcome to Kaftan</h2>
      <p class="text-gray-600">
        Authentication is ready with Firebase Auth + Firestore. Next, you can add product/catalog modules.
      </p>
    </div>

    <div class="rounded-lg bg-white p-6 shadow">
      <h3 class="mb-3 text-lg font-semibold">Imgur Image Upload</h3>
      <input type="file" accept="image/*" @change="onFileChange" class="block w-full" />
      <p v-if="uploadLoading" class="mt-3 text-sm text-gray-600">Uploading...</p>
      <p v-if="uploadError" class="mt-3 text-sm text-red-600">{{ uploadError }}</p>
      <a
        v-if="imageUrl"
        :href="imageUrl"
        target="_blank"
        rel="noreferrer"
        class="mt-3 inline-block text-indigo-600 underline"
      >
        Uploaded image link
      </a>
    </div>
  </section>
</template>
