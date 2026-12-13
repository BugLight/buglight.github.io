# buglight.github.io

## Build Setup

```bash
# install dependencies
$ npm install

# serve with hot reload at http://localhost:3000
$ npm run dev

# build for production and launch server
$ npm run build
$ npm run preview

# generate static project
$ npm run generate
```

For detailed information, see the [Nuxt 4 documentation](https://nuxt.com/docs/4.x/getting-started/introduction).

## Project Structure

Application code lives in `app/`. Static files that are served from the site root live in `public/`.

### `app/components`

The components directory contains your Vue.js components. Components make up the different parts of your page and can be reused and imported into your pages, layouts and even other components.

### `app/layouts`

Layouts are a great help when you want to change the look and feel of your Nuxt app, whether you want to include a sidebar or have distinct layouts for mobile and desktop.

### `app/pages`

This directory contains your application views and routes. Nuxt will read all the `*.vue` files inside this directory and setup Vue Router automatically.

### `app/plugins`

The plugins directory contains Nuxt plugins, including the Vuetify setup.

### `public`

Files in this directory are served unchanged from `/`.
