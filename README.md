# Flow Form Editor

专业的表单流程编辑器，支持拖拽式设计，快速构建复杂的表单流程。

## 技术栈

- **React 17** - 用户界面库
- **TypeScript** - 类型安全的 JavaScript
- **Webpack 5** - 模块打包工具
- **Ant Design 4** - UI 组件库
- **React Router 6** - 路由管理
- **SCSS** - CSS 预处理器
- **ESLint + Prettier** - 代码规范和格式化

## 功能特性

- 🎨 拖拽式表单设计器
- 📱 响应式设计，支持多端适配
- 🧩 丰富的组件库
- ⚡ 实时预览和编辑
- 💾 流程保存和管理
- 🔧 灵活的配置选项

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 开发模式

```bash
npm start
# 或
yarn start
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动

### 构建生产版本

```bash
npm run build
# 或
yarn build
```

### 代码检查

```bash
npm run lint
npm run lint:fix
```

## 项目结构

```
src/
├── components/          # 公共组件
├── pages/              # 页面组件
│   ├── HomePage/       # 首页
│   └── FlowEditor/     # 流程编辑器
├── router/             # 路由配置
├── styles/             # 全局样式
├── utils/              # 工具函数
└── index.tsx           # 应用入口
```

## 开发规范

- 使用 TypeScript 进行类型检查
- 遵循 ESLint 和 Prettier 的代码规范
- 组件使用函数式组件和 Hooks
- 样式使用 SCSS 模块化组织

## 浏览器支持

- Chrome >= 80
- Firefox >= 75
- Safari >= 13
- Edge >= 80

## 许可证

ISC
# 表单项目模式的环境配置

项目模式根据编辑器 URL 中的 `returnTo` 选择保存和读取服务，不依赖构建环境：来源为 `http://localhost:3001/form-builder`（允许查询参数和末尾斜杠）时使用 Express 的 `/api/forms`；其他来源或缺少有效 `returnTo` 时使用 formflow CLI 的 `/api/forms`。CLI 默认地址为 `http://127.0.0.1:7066`，可用 `FORMFLOW_API_URL` 覆盖；Express 默认地址为 `http://127.0.0.1:1001`，可用 `EXPRESS_API_URL` 覆盖。两个地址都是构建时配置。

生产环境单独部署编辑器，业务应用通过 `REACT_APP_FLOWFORM_EDITOR_URL` 跳转到 `/editor`。若需显示“返回业务页面”按钮，构建编辑器前将 `FLOWFORM_RETURN_ORIGIN` 设为业务应用的 origin。旧模式的 `/saveAll` 保存入口仍使用 CLI。修改构建变量后须重新构建。

## 管理页内嵌模式

react-app 的模板和组件配置管理页使用 iframe 接入编辑器，地址沿用
`REACT_APP_FLOWFORM_EDITOR_URL`，开发默认值为 `http://127.0.0.1:6575/editor`；
生产构建必须配置该变量。编辑器部署服务须允许业务页面通过 iframe 嵌入。

内嵌地址通过 `flowformMode=manage`、`kind=templates|component-configs`、
`parentOrigin` 和 `sessionId` 选择独立的 `ManageDesigner`。
该模式不调用 `/api/forms` 或 `/saveAll`，而是将 schema 交给父页面处理，
由父页面携带已有登录状态与 CSRF 调用 `/api/lowcode` 保存、发布接口。
模板物料为 Input、Card，配置表单物料为 Input、Switch。

消息协议使用 `channel=flowform-manage`、`version=1`，每条消息包含
`sessionId`、`requestId`、`type`。父页面通过 `connect/ready` 握手，
通过 `initialize/initialized` 初始化，通过 `read-schema/schema` 回读设计；
子页面的 `save` 消息表示 Ctrl/Cmd+S 保存草稿，`error` 返回通信错误。
双方校验来源窗口、origin 与会话，发送时指定精确的目标 origin。
父页面等待响应 15 秒，超时提供重试；保存成功不重新初始化设计树。

协议定义分别位于两个应用内，修改时须同步更新；运行
`node --test test/form-source.test.cjs test/manage-editor.test.cjs`
可检查协议一致性和 URL 模式兼容性。
