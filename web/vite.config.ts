import { fileURLToPath, URL } from "node:url";

import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
// @if auto-import
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
// @if ant-design-vue
import { AntDesignVueResolver } from "unplugin-vue-components/resolvers";
// @endif
// @if element-plus
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";
// @endif
// @endif
// @if router
import AutoRoutesPlugin from "vite-plugin-pages";
// @endif
// @if unocss
import unocss from "unocss/vite";
// @endif

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    base: env.VITE_BASE_PATH,
    plugins: [
      vue(),
      // @if unocss
      unocss(),
      // @endif
      // @if auto-import
      AutoImport({
        // @if !router
        imports: ["vue"],
        // @endif
        // @if router
        imports: ["vue", "vue-router"],
        // @endif
        // @if ant-design-vue
        resolvers: [AntDesignVueResolver()],
        // @endif
        // @if element-plus
        resolvers: [ElementPlusResolver()],
        // @endif
        dts: ".typings/auto-import.d.ts",
        eslintrc: {
          enabled: true,
          filepath: ".typings/.eslintrc-auto-import.json",
        },
      }),
      Components({
        // @if ant-design-vue
        resolvers: [AntDesignVueResolver()],
        // @endif
        // @if element-plus
        resolvers: [ElementPlusResolver()],
        // @endif
        dts: ".typings/components.d.ts",
        globs: ["src/components/*.{vue,tsx}", "src/components/*/index.{vue,tsx}"],
      }),
      // @endif
      // @if router
      AutoRoutesPlugin({
        routeStyle: "nuxt",
        dirs: ["src/views"],
      }),
      // @endif
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  };
});
