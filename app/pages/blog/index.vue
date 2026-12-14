<script setup lang="ts">
const { data: posts } = await useAsyncData(() => {
  return queryCollection('content')
    .where('publish')
    .order('date', 'DESC')
    .all()
})
</script>

<template>
  <v-row density="compact">
    <v-col v-for="post in posts" cols="12" xl="3" lg="4">
      <BlogCard :post="post"/>
    </v-col>
    <v-col v-if="!posts" cols="12" class="text-center">
      <h4>No posts yet :(</h4>
    </v-col>
  </v-row>
</template>
