<script setup lang="ts">
const route = useRoute()

const { data: post } = await useAsyncData(`blog:${route.params.slug}`, () => {
  return queryCollection('content').path(route.path).first()
})

if (!post.value) {
  throw createError({
    statusCode: 404,
  })
}

useSeoMeta(post.value?.seo)
</script>

<template>
  <UCard class="mx-auto max-w-5xl">
    <ContentRenderer class="mx-auto max-w-3xl" :value="post.body" />
  </UCard>
</template>
