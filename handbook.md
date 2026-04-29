# 前端规范

## 工程化架构规范

#### 底层技术栈

> Vue 3.x + Typescript + UnoCss
>

Vue 3.x 结合 Vite 实现轻量，高效开发，并通过 TypeScript 与 UnoCss 确保代码的类型安全与设计一致性

#### 目录划分

```json
src/
├── apis/                   # 封装 axios，接口管理
│   ├── index.js            # 导出所有接口或统一配置
│   ├── request.js          # axios 实例封装（拦截器、基础配置）
│   └── user.js             # 用户相关的 API 接口
│
├── assets/                 # 静态资源
│   ├── images/             # 图片资源
│   ├── icons/              # 自定义 icon 组件图片资源
│   └── fonts/              # 字体文件
│
├── hooks/                  # 统一管理 hooks
│   └── use-user-store/     # 用户状态的存储与更新
│       └── index.ts        # 导出全部 hooks
│
├── utils/                  # 统一管理 utils
│   └── parse-img-url/      # 解析图片链接
│       └── index.ts        # 导出全部 utils
│
├── components/             # 项目公用组件
│   ├── base-button.vue     # 基础按钮组件
│   ├── nav-bar.vue         # 导航栏组件
│   └── footer.vue          # 页脚组件
│
└── views/                  # 页面级组件（路由视图）
    ├── home/               # 首页
	│	└── index.vue
	│
    ├── login               # 登录页
	│	└── index.vue
	│
    └── user/               # 用户模块页面文件夹
        └── profile/        # 个人中心页
		    └── index.vue
```

<aside>
⚙

`views/`  下采用 `nameFolder` + `index.vue` 的模式增加扩展性，保持项目结构一致性，`components/` 下复杂组件同理，并且所有组件要具名导出

</aside>

#### **通用逻辑分层规范 (Utils & Hooks)**

- Utils

    纯逻辑的抽象，无状态的纯函数，只负责数据的转换和计算，不产生副作用。不能调用 hooks，不能操作 DOM 对象和 window

- Hooks

    业务逻辑的抽象，带状态的复用单元，返回值应当是一个对象，必须以 `use` 为前缀命名。可以调用 utils


#### **Git 工作流规范**

- 分支管理

    所有的新分支开发都必须基于主分支（develop）进行，新分支命名规则为

    `{type}/{username}/{branch-name}`，线上分支为 main。

- Commit 信息规范

    提交信息首行简要描述该提交涉及的改动，建议以动词开头。如需添加相关 `issue` 或任务等的链接，须与首行之间保留一个空行，从第三行开始。可参考以下格式：

    ```
    第一行 [<type>:] 简要描述该提交涉及的改动，建议以开头动词 [(<scope>)]
    第二行 空行
    第三行 相关的链接（issue 或任务链接等）
    第四行 更多必要信息
    ```

    type（可选）**:**

    ```json
    feat: 新功能
    fix: 修复问题
    docs: 添加或者修改文档
    test: 添加或者测试用例
    refactor: 重构（既不涉及新功能，也不是修复问题）
    chore: 构建工具或者辅助工具的变动
    style: 调整格式
    other: 其他
    ```

- **Pull Request 格式**
    1. 以对应的任务作为标题
    2. 描述里面附加本次 PR 的说明
    3. 描述里面附加任务相关的链接
    4. 适当添加一些 todo list
    5. 尽量使用 [squash merge](https://github.com/conventional-changelog/standard-version#should-i-always-squash-commits-when-merging-prs)

<aside>
💡

参考：

- [Understanding the GitHub flow](https://guides.github.com/introduction/flow/)
- [Using git-flow to automate your git branching workflow](https://jeffkreeftmeijer.com/git-flow/)
- [Git 工作流指南](https://github.com/xirong/my-git/blob/master/git-workflow-tutorial.md)
</aside>

## **代码风格与格式化**

#### 格式化工具链: ESLint + Prettier

为了兼顾代码质量与格式统一，我们采用 **ESLint** 负责代码逻辑校验，**Prettier** 负责代码格式化 ，集成 Typescript，根据团队实际开发需求灵活调整。**`遵循规则 Prettier 拥有最终的格式化决定权`**

```json
{
	"semi": true,
	"trailingComma": "all",
	"singleQuote": true,
	"printWidth": 80,
	"tabWidth": 2,
	"endOfLine": "lf"
}
```

<aside>
💡

Style guide: [airbnb javascript styles](https://github.com/airbnb/javascript) / [研发云前端规范](http://yzttykj.paas.sc.ctc.com/rd-manage-ui/document)

</aside>

#### 代码命名规范

> 通用原则：需清晰表达用途，简洁且可读性强
>

**函数命名**

`方法命名：前缀(可以不需要) + 动词(do) + 名词(something)`

- 普通函数：小驼峰，动词开头，如`getUserInfo`、`requestUserList`
- 事件处理函数：`handle`+ 事件名，如`handleClick`、`handleInputChange`
- 构造函数/类：类是实体的抽象，用名词是一个通用的规则，如 `Person` 、`Car`

**变量命名**

`变量命名：前缀(可以不需要) + 描述行词语(ad) + 名词(something)`

- 普通变量：小驼峰（lowerCamelCase），如`userName`、`isLoading`
- 常量命名：全大写下划线（UPPER_SNAKE_CASE），如 MAX_COUNT, API_BASE_URL
- 私有变量：下划线前缀（部分框架适用），如`_internalCache`
- 特殊变量 boolean：以 `is`、`has` 、`can`、`allow` 开头，如 `isExist` 、`hasConflict`

<aside>
🤔

请思考命名精确性，比如 **`isLoading` 和 `isLoaded` 分别是描述什么时候的状态，`isLoading` 和 `loading` 不同的使用场景**

</aside>

## 核心组件

#### 基础组件

为满足不同业务场景的开发需求，针对 Vue3 技术栈，我们制定了以下两套组件库选型策略：

**1. 企业级后台：[Ant Design Vue](https://ant.design/index-cn)**

- **适用场景**：大型、复杂且对标准化要求极高的中后台管理系统。
- **核心优势**：基于 Ant Design 设计体系，采用现代化的 CSS-in-JS 方案。组件库覆盖面广，涵盖绝大多数企业级业务场景，设计风格沉稳、专业，能够有效保证产品体验的一致性与规范性。

**2. 现代化轻应用：[ElementPlus](https://element-plus.org/en-US/guide/quickstart)**

- **适用场景**：追求高性能、高灵活性的轻量级或现代 Web 应用。
- **核心优势**：基于 Vue 3 深度开发，采用 CSS 变量方案，具备极佳的性能表现与新手友好。其拥有完备的 TypeScript 支持，主题定制能力极其灵活（无需预处理器即可换肤），在保持轻量化的同时覆盖了绝大多数常用组件场景。

#### 可视化组件

1. 地图组件

    为高效构建稳定、可扩展的地理信息系统，并满足二维与 2.5D 三维可视化需求，本项目确定采用以下技术栈 `CesiumJS + 天地图/高德地图/mapbox`。

    核心架构采用分层设计，引入 CesiumJS 作为三维引擎，以支持复杂的 2.5D 场景渲染。地图数据源将整合底层地图，确保地理信息的精确性与丰富度。

    <aside>
    ❓

    团队似乎已有基于 Cesium 封装的业务开发框架 **`scditmap`**，可预览[`demo`](http://yzttykj.paas.sc.ctc.com/rd-manage-ui/digitalTwinExample?path=/rd-manage-ui/example/spatial/slope.html)

    </aside>

2. 图表组件

    为构建高性能、多维度且交互丰富的数据可视化系统，并满足从常规报表到大屏监控的多样化展示需求，本项目确定采用以下技术栈 **`ECharts + Vue 3.x`**

3. 大屏缩放策略

    引入第三方插件 [`v-scale-screen`](https://github.com/Alfred-Skyblue/v-scale-screen)


## 部署流程

1. **代码提交与检查**
    - **触发条件**： pr 通过 approved 添加对应的标签 `run-ci`。
    - **执行动作**：
        - 提交前本地会先跑一次 `ci` 通过后才能推送正确的代码到仓库（`pnpm run prepare`）
        - 安装依赖（`pnpm install`）。
        - 代码风格检查（`pnpm run lint`）。
    - **通过标准**：无报错，无严重警告。
2. **构建与测试**
    - 配置环境变量：

        使用 .env.development、 .env. production 和 .env.test 文件来区分不同环境的配置（如API 基础地址），并通过 import.meta. env 在代码中访问。

    - **触发条件**： release 发布版本。
    - **执行动作**：
        - 开发环境 打包命令 `pnpm run build:dev`
        - 测试环境 打包命令 `pnpm run build:test`
        - 生产环境 打包命令 `pnpm run build:prod`
    - **产出物**：生成 `dist` 目录。
3. **部署**
    - 说明：此阶段的具体执行逻辑（Docker 构建）取决于具体项目的服务器环境。
    - **通用要求**：
        - 支持**回滚**机制。
        - 部署成功后，及时通知对应同事。
