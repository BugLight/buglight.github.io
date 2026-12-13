<template>
  <v-app>
    <v-app-bar
      flat
      scroll-behavior="hide"
    >
      <v-spacer />
      <h1 class="buglight-title">
        {{ title }}
      </h1>
      <v-spacer />
      <template v-slot:extension>
        <v-tabs class="w-100" align-tabs="center">
          <v-tab
            v-for="link in links"
            :key="link.text"
            :to="link.to"
          >
            {{ link.text }}
          </v-tab>
        </v-tabs>
      </template>
    </v-app-bar>
    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>
<v-footer class="text-center d-flex flex-column ga-2 py-4">
    <div class="d-flex ga-3">
      <v-btn
        v-for="contact in contacts"
        :key="contact.icon"
        :icon="contact.icon"
        :href="contact.href"
        density="comfortable"
        variant="text"
      ></v-btn>
    </div>
    <div>
      &copy; Dani Zhukov {{ new Date().getFullYear() }}
    </div>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  name: 'DefaultLayout',
  data () {
    return {
      title: 'Buglight',
      links: [
        {
          text: 'Home',
          to: '/',
        },
        {
          text: 'Blog',
          to: '/blog',
        }
      ],
      contacts: [
        {
          icon: 'mdi-github',
          href: 'https://github.com/buglight',
        },
        {
          icon: 'mdi-linkedin',
          href: 'https://linkedin.com/in/dmzhukov',
        },
        {
          icon: 'mdi-email',
          href: 'mailto:dmzhukov@outlook.com',
        },
      ],
    }
  }
}
</script>

<style>
.buglight-title {
  font-family: 'Chakra Petch', sans-serif;
  text-transform: uppercase;
}
</style>
