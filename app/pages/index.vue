<script setup lang="ts">
const { data: latest } = await useAsyncData(() => {
  return queryCollection('content')
    .where('publish')
    .order('date', 'DESC')
    .first()
})
</script>

<template>
  <v-row justify="center" align="center">
    <v-col cols="12">
      <v-card class="mx-auto px-auto">
        <v-card-item>
          <v-card-title>
            Hi, I'm Dani!
          </v-card-title>
          <v-card-subtitle>
            a.k.a. buglight
          </v-card-subtitle>
        </v-card-item>
        <v-card-text>
          <p class="mb-2">
          I'm a software engineer and an open-source enthusiast passionate
          about everything with "nix" in its name.
          </p>
          <p class="mb-2">
          I believe declarative is better than imperative and therefore in my
          free time I like configuring all things imaginable with Nix: my
          <a href="https://github.com/buglight/nixos-config">
            operating system
          </a>,
          <a href="https://github.com/buglight/my-nvim-config">
            text editor
          </a>,
          <a href="https://github.com/BugLight/coffee-therapy-app/blob/main/flake.nix">
            build environments
          </a>,
          etc.
          </p>
          <p class="mb-2">
          Recently, I've been working a lot with search systems - building data
          enrichment pipelines and maintaining document databases. That made me
          particularly interested in distributed computing and search
          technologies. Maybe I'll even share something that I learned.
          </p>
          <p class="mb-2">
          I enjoy sharing my special interests and the little knowledge I have
          with others. And that's why I made this site. So feel free to look
          around and maybe read something from
          <NuxtLink to="blog">my blog</NuxtLink>.
          I hope you'll find it interesting and useful!
          </p>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
  <v-row>
    <v-col v-if="latest">
      <BlogCard :post="latest"/>
    </v-col>
  </v-row>
</template>
