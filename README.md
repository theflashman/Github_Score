# GitHub项目评分系统

一个纯前端的GitHub项目分析工具，可以帮助用户分析GitHub用户或仓库的各项指标。

## 功能特性

- **项目分析**: 输入GitHub用户名或仓库地址，获取项目的详细信息
- **数据可视化**: 直观展示Star数、Fork数、Watchers数等关键指标
- **语言分布**: 使用饼图展示项目的编程语言分布
- **响应式布局**: 支持在不同设备上正常显示
- **多语言支持**: 支持中文和英文两种语言

## 技术栈

- **React** - 前端框架
- **TypeScript** - 类型安全
- **Ant Design** - UI组件库
- **Recharts** - 图表库
- **Axios** - HTTP客户端
- **Vite** - 构建工具

## 使用方法

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 生产构建

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 使用说明

1. 在搜索框中输入GitHub用户名或仓库地址
   - 用户名格式: `username`
   - 仓库地址格式: `username/repository` 或完整URL
2. 点击搜索按钮或按回车键进行搜索
3. 查看项目统计信息和可视化图表

## 项目结构

```
├── src/
│   ├── components/          # React组件
│   │   ├── SearchBar.tsx    # 搜索栏组件
│   │   ├── StatsCard.tsx    # 统计卡片组件
│   │   ├── LanguageChart.tsx # 语言分布图组件
│   │   ├── RepoList.tsx     # 仓库列表组件
│   │   └── UserInfo.tsx     # 用户信息组件
│   ├── services/            # 服务层
│   │   └── github.ts        # GitHub API服务
│   ├── i18n/                # 国际化
│   │   └── languages.ts     # 语言配置
│   ├── types/               # TypeScript类型定义
│   │   └── index.ts         # 类型定义
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式
├── index.html               # HTML模板
├── package.json             # 项目配置
├── tsconfig.json            # TypeScript配置
├── vite.config.ts           # Vite配置
└── README.md                # 项目说明
```

## 注意事项

- 本项目为纯前端项目，所有数据通过GitHub API获取
- GitHub API有请求频率限制，使用时请遵守相关规定
- 项目不存储任何用户数据，所有操作均在浏览器端完成

## License

MIT
