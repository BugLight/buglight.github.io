<script setup lang="ts">
const { data: latest } = await useAsyncData(() => {
  return queryCollection('content')
    .where('publish', '=', true)
    .order('date', 'DESC')
    .first()
})
</script>

<template>
  <div class="space-y-6">
    <UCard>
      <template #header>
        <h1 class="text-xl font-semibold text-highlighted">
          Hi, I'm Dani!
        </h1>
        <p class="text-sm text-muted">
          a.k.a. buglight
        </p>
      </template>

      <div class="space-y-4 text-muted">
        <p>
          I'm a software engineer and an open-source enthusiast passionate
          about everything with "nix" in its name.
        </p>
        <p>
          I believe declarative is better than imperative and therefore in my
          free time I like configuring all things imaginable with Nix: my
          <a class="text-primary underline underline-offset-2" href="https://github.com/buglight/nixos-config">
            operating system
          </a>,
          <a class="text-primary underline underline-offset-2" href="https://github.com/buglight/my-nvim-config">
            text editor
          </a>,
          <a class="text-primary underline underline-offset-2" href="https://github.com/BugLight/coffee-therapy-app/blob/main/flake.nix">
            build environments
          </a>,
          etc.
        </p>
        <p>
          Recently, I've been working a lot with search systems - building data
          enrichment pipelines and maintaining document databases. That made me
          particularly interested in distributed computing and search
          technologies. Maybe I'll even share something that I learned.
        </p>
        <p>
          I enjoy sharing my special interests and the little knowledge I have
          with others. And that's why I made this site. So feel free to look
          around and maybe read something from
          <NuxtLink class="text-primary underline underline-offset-2" to="/blog">my blog</NuxtLink>.
          I hope you'll find it interesting and useful!
        </p>
      </div>
    </UCard>

    <BlogCard v-if="latest" :post="latest" />
  </div>
</template>
