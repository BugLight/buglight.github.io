<script setup lang="ts">
const links = [
  { label: 'Home', to: '/' },
  { label: 'Blog', to: '/blog' },
]

const contacts = [
  {
    label: 'GitHub',
    icon: 'i-mdi-github',
    to: 'https://github.com/buglight',
  },
  {
    label: 'LinkedIn',
    icon: 'i-mdi-linkedin',
    to: 'https://linkedin.com/in/dmzhukov',
  },
  {
    label: 'Email',
    icon: 'i-mdi-email',
    to: 'mailto:dmzhukov@outlook.com',
  },
]
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-50 border-b border-default bg-default/95 backdrop-blur">
      <UContainer class="flex flex-col items-center gap-2 py-3">
        <NuxtLink to="/" aria-label="Buglight home">
          <h1 class="buglight-title text-2xl font-light tracking-wide">
            Buglight
          </h1>
        </NuxtLink>

        <UNavigationMenu :items="links" />
      </UContainer>
    </header>

    <main class="flex-1 py-6 sm:py-8">
      <UContainer>
        <slot />
      </UContainer>
    </main>

    <footer class="border-t border-default py-6">
      <UContainer class="flex flex-col items-center gap-2 text-sm text-muted">
        <div class="flex gap-1">
          <UButton
            v-for="contact in contacts"
            :key="contact.label"
            :aria-label="contact.label"
            :icon="contact.icon"
            :to="contact.to"
            color="neutral"
            variant="ghost"
            square
          />
        </div>

        <p>&copy; Dani Zhukov {{ new Date().getFullYear() }}</p>
      </UContainer>
    </footer>
  </div>
</template>
