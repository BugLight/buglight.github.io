import { createVuetify } from 'vuetify'
import {aliases, mdi} from 'vuetify/lib/iconsets/mdi';

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    theme: {
      defaultTheme: 'dark',
      themes: {
        dark: {
          dark: true,
          colors: {
            primary: '#1976D2',
            accent: '#424242',
            secondary: '#FFA000',
            info: '#26A69A',
            warning: '#FFC107',
            error: '#DD2C00',
            success: '#00E676'
          }
        }
      }
    },
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: {
        mdi
      }
    },
  })

  nuxtApp.vueApp.use(vuetify)
})
