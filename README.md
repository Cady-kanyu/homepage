# 个人主页

一个现代化的个人主页，使用 Next.js 14、TypeScript、Tailwind CSS 和 Framer Motion 构建。

## 功能特性

- 🎨 现代化设计，响应式布局
- ⚡ 基于 Next.js 14 App Router
- 🎭 流畅的动画效果 (Framer Motion)
- 📱 完全响应式设计
- 🎯 SEO 优化
- 🌙 支持深色模式 (可扩展)
- 📧 联系表单
- 🔗 社交媒体链接

## 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **图标**: Lucide React
- **字体**: Inter (Google Fonts)

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 运行开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看结果。

### 构建生产版本

```bash
npm run build
# 或
yarn build
# 或
pnpm build
```

## 项目结构

```
src/
├── app/
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 主页面
├── components/
│   ├── Navbar.tsx       # 导航栏
│   ├── Hero.tsx         # 英雄区域
│   ├── About.tsx        # 关于我
│   ├── Skills.tsx       # 技能展示
│   ├── Projects.tsx     # 项目展示
│   ├── Contact.tsx      # 联系表单
│   └── Footer.tsx       # 页脚
└── lib/                 # 工具函数
```

## 自定义配置

### 个人信息

编辑以下文件中的个人信息：

- `src/components/Hero.tsx` - 主要介绍和头像
- `src/components/About.tsx` - 个人简介和工作经历
- `src/components/Skills.tsx` - 技能列表
- `src/components/Projects.tsx` - 项目展示
- `src/components/Contact.tsx` - 联系信息
- `src/components/Footer.tsx` - 页脚信息

### 样式定制

- 主色调：在 `tailwind.config.ts` 中修改 `primary` 颜色
- 全局样式：编辑 `src/app/globals.css`
- 组件样式：直接修改对应组件的 Tailwind 类名

### 部署

推荐使用 Vercel 部署：

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 自动部署完成

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

如有问题，请通过以下方式联系：

- 邮箱：your.email@example.com
- GitHub：https://github.com/yourusername
- LinkedIn：https://linkedin.com/in/yourusername
