<script setup>
defineProps(['post'])
</script>

<template>
  <UCard class="h-full">
    <template #header>
      <h2 class="text-lg font-semibold text-highlighted">
        {{ post.title }}
      </h2>
      <p class="mt-1 text-sm text-muted">
        {{ post.date }}
      </p>
    </template>

    <p class="text-muted">
      {{ post.description }}
    </p>

    <template #footer>
      <UButton :to="post.path" variant="link" class="p-0">
        Read more
      </UButton>
    </template>
  </UCard>
</template>
