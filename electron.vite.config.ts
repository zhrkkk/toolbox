import { resolve } from 'path'
import { defineConfig } from 'electron-vite'
import vue from '@vitejs/plugin-vue'
import VueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'

export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src')
      }
    },
    plugins: [
      vue(),
      VueDevTools(),
      AutoImport({
        imports: ['vue', 'vue-router'],
        vueTemplate: true,
        resolvers: []
      }),
      Components({
        resolvers: []
      })
    ],
    // build: {
    //   rollupOptions: {
    //     input: {
    //       index: resolve(__dirname, 'src/renderer/index.html'),
    //       'splash/1': resolve(__dirname, 'src/renderer/splash/1.html'),
    //       'splash/2': resolve(__dirname, 'src/renderer/splash/2.html')
    //     }
    //   }
    // }
  }
})
