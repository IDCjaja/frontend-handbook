#!/usr/bin/env node

const inquirer = require('inquirer');
const fs = require('fs-extra');
const path = require('path');

async function main() {
  console.log('Welcome to Vue + TypeScript + Vite Scaffold Setup!');

  const answers = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'unocss',
      message: 'Do you want to install UnoCSS?',
      default: true,
    },
    {
      type: 'confirm',
      name: 'vueRouter',
      message: 'Do you want to install Vue Router?',
      default: true,
    },
    {
      type: 'confirm',
      name: 'lodash',
      message: 'Do you want to install Lodash?',
      default: false,
    },
    {
      type: 'confirm',
      name: 'autoImport',
      message: 'Do you want to configure auto import?',
      default: true,
    },
  ]);

  console.log('Setting up your project...');

  // Copy template files
  const templateDir = path.join(__dirname);
  const targetDir = process.cwd();

  // Assuming the script is run in the cloned repo, but for scaffold, perhaps copy to current dir
  // For npx makes <repo>, it clones the repo to a temp dir and runs the script

  // For simplicity, assume we are in the project dir

  // Install dependencies based on answers
  const packageJsonPath = path.join(targetDir, 'package.json');
  const packageJson = await fs.readJson(packageJsonPath);

  if (answers.unocss) {
    packageJson.devDependencies['@unocss/core'] = '^0.50.0';
    packageJson.devDependencies['@unocss/preset-uno'] = '^0.50.0';
    packageJson.devDependencies['unocss'] = '^0.50.0';
    // Also update vite.config.ts to include UnoCSS
  }

  if (answers.vueRouter) {
    packageJson.dependencies['vue-router'] = '^4.2.0';
  }

  if (answers.lodash) {
    packageJson.dependencies['lodash'] = '^4.17.0';
  }

  if (answers.autoImport) {
    packageJson.devDependencies['unplugin-auto-import'] = '^0.16.0';
    packageJson.devDependencies['unplugin-vue-components'] = '^0.24.0';
    // Update vite.config.ts
  }

  // Update vite.config.ts
  const viteConfigPath = path.join(targetDir, 'vite.config.ts');
  let viteConfig = await fs.readFile(viteConfigPath, 'utf-8');

  if (answers.unocss) {
    viteConfig = viteConfig.replace(
      "import { defineConfig } from 'vite'\nimport vue from '@vitejs/plugin-vue'\n\n// https://vitejs.dev/config/\nexport default defineConfig({\n  plugins: [vue()],\n})",
      "import { defineConfig } from 'vite'\nimport vue from '@vitejs/plugin-vue'\nimport UnoCSS from 'unocss/vite'\n\n// https://vitejs.dev/config/\nexport default defineConfig({\n  plugins: [vue(), UnoCSS()],\n})"
    );
  }

  if (answers.autoImport) {
    viteConfig = viteConfig.replace(
      "import { defineConfig } from 'vite'\nimport vue from '@vitejs/plugin-vue'",
      "import { defineConfig } from 'vite'\nimport vue from '@vitejs/plugin-vue'\nimport AutoImport from 'unplugin-auto-import/vite'\nimport Components from 'unplugin-vue-components/vite'"
    );
    viteConfig = viteConfig.replace(
      "export default defineConfig({\n  plugins: [vue()],\n})",
      "export default defineConfig({\n  plugins: [\n    vue(),\n    AutoImport({\n      imports: ['vue'],\n      dts: 'src/auto-imports.d.ts',\n    }),\n    Components({\n      dts: 'src/components.d.ts',\n    }),\n  ],\n})"
    );
  }

  await fs.writeFile(viteConfigPath, viteConfig);
}

main().catch(console.error);
