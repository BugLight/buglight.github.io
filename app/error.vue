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
  <v-app>
    <v-main class="d-flex align-center justify-center">
      <div class="text-center">
        <h1>{{ title }}</h1>
        <NuxtLink to="/" @click="clearError({ redirect: '/' })">
          Home page
        </NuxtLink>
      </div>
    </v-main>
  </v-app>
</template>

<style scoped>
h1 {
  font-size: 20px;
}
</style>
