<script setup>
defineProps(['post'])
</script>

<template>
  <v-card
    :title="post.title"
    :subtitle="post.date"
    :text="post.description"
  >
    <template v-slot:actions>
      <v-btn text="Read more" :to="post.path"></v-btn>
    </template>
  </v-card>
</template>
