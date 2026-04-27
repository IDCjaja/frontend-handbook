import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import vue from '@vitejs/plugin-vue'
// @if auto-import
import AutoImport from 'unplugin-auto-import/vite'
// @endif
// @if unocss
import unocss from 'unocss/vite'
// @endif

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())

  return {
    plugins: [
      uni.default(),
      vue(),
      unocss(),
      // @if auto-import
      AutoImport({
        imports: ['uni-app'],
        dts: '.typings/auto-import.d.ts',
        eslintrc: {
          enabled: true,
          filepath: '.typings/.eslintrc-auto-import.json'
        }
      })
      // @endif
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    define: {
      //配置环境变量，在项目中可以用process.env读取到相应配置
      'process.env': env
    }
  }
})
