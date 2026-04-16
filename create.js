#!/usr/bin/env node

import { execSync } from 'child_process';
import inquirer from 'inquirer';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function checkPackageManager(name) {
  try {
    execSync(`${name} -v`, { stdio: 'ignore' });
    return true;
  } catch (e) {
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const projectName = args[0] || 'my-app';
  const targetDir = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.join(process.cwd(), projectName);

  console.log('📂 当前工作目录:', process.cwd());
  console.log('🎯 目标项目路径:', targetDir);

  // 1. 检查目录是否存在
  if (fs.existsSync(targetDir)) {
    console.log(`❌ 目录 "${projectName}" 已存在`);
    return;
  }

  // 2. 交互式提问
  const answers = await inquirer.prompt([
    {
      type: 'list',
      name: 'platform',
      message: '请选择项目类型:',
      choices: [
        { name: 'Web 端 (Vue3 + Vite)', value: 'web' },
        { name: '跨端应用 (UniApp + Vue3)', value: 'uniapp' }
      ]
    },
    { type: 'confirm', name: 'unocss', message: '安装 UnoCSS?', default: true },
    { type: 'confirm', name: 'vueRouter', message: '安装 Vue Router?', default: true },
    { type: 'confirm', name: 'lodash', message: '安装 Lodash?', default: false },
    {
      type: 'confirm',
      name: 'installDeps',
      message: '是否现在安装依赖?',
      default: true
    }
  ]);

  console.log('⚙️ 正在生成项目...', targetDir, process.cwd());

  // 3. 创建目标目录
  await fs.ensureDir(targetDir);

  // 4. 【核心步骤 A】复制公共模板 (Common)
  // 无论选什么，都先复制 common 目录的内容
  const commonTemplatePath = path.join(__dirname, 'templates', 'common');
  await fs.copy(commonTemplatePath, targetDir, {
    filter: (src) => !src.endsWith('.git') // 排除 git 历史
  });

  // 5. 【核心步骤 B】复制平台特定模板 (Platform Specific)
  // 根据用户选择，叠加对应的模板
  const platformTemplatePath = path.join(__dirname, 'templates', answers.platform);
  await fs.copy(platformTemplatePath, targetDir, {
    overwrite: true // 如果平台模板中有和 common 重名的文件（如 index.html），覆盖它
  });

  // 6. 动态修改 package.json
  const packageJsonPath = path.join(targetDir, 'package.json');
  // 确保 common 模板里有一个基础的 package.json，否则这里会报错
  let packageJson = await fs.readJson(packageJsonPath);

  // 设置项目名称
  packageJson.name = projectName.toLowerCase();

  // 根据选择添加依赖
  if (answers.vueRouter) packageJson.dependencies['vue-router'] = '^4.2.0';
  if (answers.lodash) packageJson.dependencies['lodash'] = '^4.17.0';

  // UniApp 特有依赖
  if (answers.platform === 'uniapp') {
    packageJson.dependencies['@dcloudio/uni-app'] = '^3.0.0-3080720230703001'; // 示例版本
    // 添加其他 uni-app 依赖...
  }

  await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 });

  if (answers.installDeps) {
   console.log('\n📦 正在安装依赖...');

   // 检测 pnpm 是否已安装
    const packageManager = checkPackageManager('pnpm') ? 'pnpm' : 'npm';
    console.log(`👉 检测到 ${packageManager}，正在使用它安装...`);

    try {
      // 执行安装命令
      // 如果是 pnpm，执行 pnpm install；如果是 npm，执行 npm install
      execSync(`${packageManager} install`, {
        cwd: targetDir,
        stdio: 'inherit' // 让安装进度直接显示在屏幕上
      });
      console.log('\n✅ 依赖安装完成！');
    } catch (error) {
      console.log('\n⚠️  依赖安装失败，请稍后手动执行安装');
    }
  }

  // 7. 动态修改 Vite 配置 (根据之前的逻辑)
  // ... (保留你之前写的修改 vite.config.ts 的逻辑) ...

  console.log(`\n🎉 成功! 项目 "${projectName}" (${answers.platform}) 已创建。`);
  console.log(`\n👉 接下来请执行:`);
  console.log(`   cd ${projectName}`);
  console.log(`   npm install`);
  console.log(`   npm run dev`);
}

main().catch(console.error);
