import { execSync } from 'child_process'
import path from 'node:path'

function isAvailable(bin) {
  try {
    execSync(bin + ' -v')
    return true
  } catch (e) {
    return false
  }
}

export default async function ({
  unattended,
  prompts,
  run,
  properties,
  ansiColors
}) {
  const c = ansiColors
  let depsInstalled = false

  if (!unattended) {
    const choices = [{ title: 'No' }, { value: 'pnpm', title: 'Yes, use pnpm' }]

    if (isAvailable('npm')) {
      choices.push({ value: 'npm', title: 'Yes, use npm' })
    }

    if (isAvailable('yarn')) {
      choices.push({ value: 'yarn', title: 'Yes, use yarn' })
    }

    const result = await prompts.select({
      message: 'Do you want to install npm dependencies now?',
      choices
    })

    if (result) {
      await run('chmod', ['-R', '+x', '.husky'])

      execSync('git init', {
        cwd: path.join(process.cwd(), properties.name),
        stdio: 'ignore'
      })
      console.log(c.green('Git repository initialized.'))

      try {
        await run(result, ['install'])
        depsInstalled = true
      } catch (e) {
        console.warn(
          c.yellow(
            'Dependency installation failed, you can try to run it manually later.'
          )
        )
      }
    }
  }

  console.log(`\n${c.underline.bold('Get Started')}`)
  console.log('cd ' + properties.name)
  if (!depsInstalled) console.log('pnpm install')
  console.log('pnpm dev\n')
}
