<script setup>
const props = defineProps({
  error: {
    type: Object,
    required: true
  }
})

const title = computed(() => props.error.statusCode === 404
  ? '404 Not Found'
  : 'An error occurred')

useHead({ title })
</script>

<template>
  <UApp>
    <main class="flex min-h-screen items-center justify-center p-4">
      <UCard class="w-full max-w-md text-center">
        <h1 class="text-xl font-semibold text-highlighted">
          {{ title }}
        </h1>
        <UButton class="mt-6" @click="clearError({ redirect: '/' })">
          Home page
        </UButton>
      </UCard>
    </main>
  </UApp>
</template>
