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
  <v-row justify="center" align="center">
    <v-col cols="12">
      <v-card class="mx-auto px-auto">
        <v-card-text>
          <ContentRenderer :value="post.body"/>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

