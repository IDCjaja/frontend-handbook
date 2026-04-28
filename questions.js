export default [
  {
    name: 'platform',
    message: 'please select project type',
    choices: [
      { name: 'Vue3 + Vite', value: 'web' },
      { name: 'UniApp', value: 'uniapp' }
    ]
  },
  {
    if: 'web',
    multiple: true,
    message: 'What features do you want to use for this project?',
    choices: [
      { value: 'router', title: 'Vue Router', selected: true },
      { value: 'auto-import', title: 'Auto Import' },
      { value: 'pinia', title: 'Pinia' },
      { value: 'lodash-es', title: 'Lodash-es' }
    ]
  },
  {
    if: 'uniapp',
    multiple: true,
    message: 'What features do you want to use for this project?',
    choices: [
      { value: 'auto-import', title: 'Auto Import' },
      { value: 'pinia', title: 'Pinia' },
      { value: 'lodash-es', title: 'Lodash-es' }
    ]
  },
  {
    if: 'web',
    message: 'Which basic components do you want?',
    choices: [
      { value: 'ant-design-vue', title: 'Ant Design Vue', selected: true },
      { value: 'element-plus', title: 'Element Plus' }
    ]
  },
  {
    message: 'Which css resolution do you want?',
    choices: [
      {
        title: 'UnoCss',
        hint: 'preferred and recommendation',
        value: 'unocss'
      },
      {
        title: 'Sass',
        value: 'sass'
      },
      {
        title: 'None'
      }
    ]
  }
]
