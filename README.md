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
