<script setup lang="ts">
const { data: posts } = await useAsyncData(() => {
  return queryCollection('content')
    .where('publish', '=', true)
    .order('date', 'DESC')
    .all()
})
</script>

<template>
  <div v-if="posts?.length" class="grid gap-4 lg:grid-cols-3 xl:grid-cols-4">
    <BlogCard
      v-for="post in posts"
      :key="post.path"
      :post="post"
    />
  </div>

  <UCard v-else>
    <p class="text-center text-muted">
      No posts yet :(
    </p>
  </UCard>
</template>
