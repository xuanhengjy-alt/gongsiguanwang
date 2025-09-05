## UI 线框与组件清单（依据《PRD_官网.md》）

### 1. 全局布局
- 头部导航（吸顶）/ 主内容区 / 页脚。
- 容器宽度：max 1200–1440px，左右 16–24px 边距。

### 2. 导航（Header）
- 组件：`NavBar`、`Logo`、`NavMenu`、`Hamburger`、`MobileDrawer`。
- 交互：滚动吸顶、当前项高亮、汉堡展开抽屉。
- 断点：<768px 使用抽屉。

### 3. 首页（Home）
- 模块 A：`BannerCarousel`（图+标题+按钮）。
- 模块 B：`ServiceCardGrid`（10 项）。
- 模块 C：`ClientLogoWall`（自适配比例）。
- 模块 D：`FriendlyLinks` + `FooterInfo`。
- 可选：`NewsBrief`、`CTAFloatBar`、`Testimonials`。

### 4. 业务范围（Services）
- 组件：`SideToc`、`ServiceDetailPanel`、`FAQ`、`ContactFormModal`。

### 5. 页脚（Footer）
- 组件：`Footer`（友情链接、公司信息、备案、版权、社交）。

### 6. 交互与状态
- 按钮：主按钮/次按钮/禁用/加载。
- 表单：输入框/选择器/勾选/验证提示。

### 7. 样式规范
- 颜色：主题蓝（可配置）、灰阶、状态色。
- 字体：系统中文字体栈；字号 12–20；行高 1.5–1.75。
- 间距：8px 基准；卡片圆角 8–12px；阴影轻。


