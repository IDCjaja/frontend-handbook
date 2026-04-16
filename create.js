#!/usr/bin/env node

const inquirer = require('inquirer');
const fs = require('fs-extra');
const path = require('path');

async function main() {
  // 1. 获取命令行参数
  const args = process.argv.slice(2);
  // 核心修改：如果 args[0] 存在则使用它，否则默认为 'my-app'
  const projectName = args[0] || 'my-app';

  // 2. 定义目标路径
  const cwd = process.cwd();
  const targetDir = path.join(cwd, projectName);

  // 3. 检查目录是否已存在
  if (fs.existsSync(targetDir)) {
    console.log(`\n❌ 错误: 目录 "${projectName}" 已存在。`);
    console.log('请删除该目录或换个名字重试。');
    process.exit(1);
  }

  console.log('🚀 Welcome to Vue + TypeScript + Vite Scaffold Setup!');
  // 提示用户当前使用的项目名
  console.log(`📂 正在准备创建项目: ${projectName}`);

  // 4. 执行交互式问答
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

  console.log('\n⚙️ 正在配置你的项目...');

  // 5. 创建目标目录
  await fs.ensureDir(targetDir);

  // 6. 复制文件
  const files = await fs.readdir(__dirname);

  for (const file of files) {
    if (file !== 'questions.js' && file !== 'node_modules') {
      const src = path.join(__dirname, file);
      const dest = path.join(targetDir, file);
      await fs.copy(src, dest);
    }
  }

  // 7. 修改 package.json
  const packageJsonPath = path.join(targetDir, 'package.json');
  const packageJson = await fs.readJson(packageJsonPath);

  if (answers.unocss) {
    packageJson.devDependencies['@unocss/core'] = '^0.50.0';
    packageJson.devDependencies['@unocss/preset-uno'] = '^0.50.0';
    packageJson.devDependencies['unocss'] = '^0.50.0';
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
  }

  await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 });

  // 8. 修改 vite.config.ts
  const viteConfigPath = path.join(targetDir, 'vite.config.ts');
  let viteConfig = await fs.readFile(viteConfigPath, 'utf-8');

  let importStatements = "import { defineConfig } from 'vite'\nimport vue from '@vitejs/plugin-vue'";
  let pluginsArray = "plugins: [vue()]";

  if (answers.unocss) {
    importStatements += "\nimport UnoCSS from 'unocss/vite'";
    pluginsArray = pluginsArray.replace("plugins: [vue()]", "plugins: [vue(), UnoCSS()]");
  }

  if (answers.autoImport) {
    importStatements += "\nimport AutoImport from 'unplugin-auto-import/vite'\nimport Components from 'unplugin-vue-components/vite'";
    pluginsArray = pluginsArray.replace(
      "plugins: [vue()]",
      `plugins: [\n    vue(),\n    AutoImport({\n      imports: ['vue'],\n      dts: 'src/auto-imports.d.ts',\n    }),\n    Components({\n      dts: 'src/components.d.ts',\n    }),\n  ]`
    );
  }

  let finalConfig = viteConfig
    .replace(/import \{ defineConfig \} from 'vite'[\s\S]*?import vue from '@vitejs\/plugin-vue'/, importStatements)
    .replace(/export default defineConfig\(\{[\s\S]*?plugins: \[vue\(\)\],[\s\S]*?\}\)/, `export default defineConfig({\n  ${pluginsArray},\n})`);

  if (answers.unocss && !answers.autoImport) {
     finalConfig = finalConfig.replace("plugins: [vue()]", "plugins: [vue(), UnoCSS()]");
  }

  await fs.writeFile(viteConfigPath, finalConfig);

  console.log(`\n🎉 成功! 项目 "${projectName}" 已创建。`);
  console.log(`\n👉 接下来请执行:`);
  console.log(`   cd ${projectName}`);
  console.log(`   pnpm install`);
  console.log(`   pnpm run dev`);
}

main().catch(console.error);
