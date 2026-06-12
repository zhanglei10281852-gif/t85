## 1. 架构设计

```mermaid
flowchart TD
    A["Vue3 + Vite + TypeScript SPA"] --> B["视图层 Views"]
    A --> C["组件层 Components"]
    A --> D["状态层 Stores (Pinia)"]
    A --> E["路由层 Router"]
    B --> B1["首页 HomeView"]
    B --> B2["详情页 DetailView"]
    B --> B3["答题页 QuizView"]
    B --> B4["个人中心 ProfileView"]
    B --> B5["收藏页 FavoritesView"]
    C --> C1["Banner轮播"]
    C --> C2["项目卡片"]
    C --> C3["筛选Tag"]
    C --> C4["步骤条Stepper"]
    C --> C5["图片画廊"]
    C --> C6["雷达图Radar"]
    C --> C7["主题切换"]
    C --> C8["底部导航(移动端)"]
    D --> D1["userStore (学习记录/时长/收藏)"]
    D --> D2["themeStore (亮色/暗色)"]
    D --> D3["heritageStore (非遗数据)"]
    E --> E1["Vue Router + Transition"]
    F["数据层 Mock/Data"] --> G["heritageData (8个非遗项目)"]
    F --> H["localStorage持久化"]
```

## 2. 技术说明

- **前端框架**：Vue 3.4+ (Composition API + `<script setup>`) + TypeScript 5.3+
- **构建工具**：Vite 5.x，启用 HMR 和生产构建压缩
- **路由管理**：Vue Router 4.x，路由懒加载，`<Transition>` 包裹页面过渡
- **状态管理**：Pinia 2.x，插件 `pinia-plugin-persistedstate` 持久化到 localStorage
- **样式方案**：原生 SCSS + CSS Variables，配合 `:root` 和 `[data-theme="dark"]` 切换主题
- **图表库**：ECharts 5.x（仅使用雷达图，按需引入减小包体积）
- **图标库**：使用在线 SVG 图标或本地 SVG 组件，避免引入多余图标库
- **后端/数据库**：无后端，纯前端 Mock 数据
- **数据存储**：localStorage 存储用户学习记录、收藏、分数、主题偏好

## 3. 路由定义

| 路由路径 | 页面名称 | 说明 |
|----------|----------|------|
| `/` | 首页 | Banner、项目网格、筛选搜索 |
| `/detail/:id` | 项目详情页 | 动态路由，根据 id 展示非遗项目详情 |
| `/quiz/:id` | 答题页面 | 展示该项目 5 道知识问答题 |
| `/profile` | 个人中心 | 学习进度、雷达图、时长统计 |
| `/favorites` | 收藏列表 | 展示已收藏项目 |
| `*` | 404 重定向 | 兜底路由跳转首页 |

## 4. 数据模型

### 4.1 数据模型定义 (ER Diagram)

```mermaid
erDiagram
    HERITAGE {
        string id PK "唯一标识"
        string name "项目名称"
        string level "级别：国家级/省级"
        string category "类别：传统美术/戏剧/技艺"
        string intro "简介200字"
        string history "历史渊源300字"
        string[] images "图片URL列表"
        CraftStep[] craftSteps "工艺步骤"
        Inheritor inheritor "代表性传承人"
        QuizQuestion[] quiz "知识问答题"
    }
    CRAFT_STEP {
        int stepNumber "步骤序号"
        string title "步骤标题"
        string description "步骤描述"
    }
    INHERITOR {
        string name "传承人姓名"
        string intro "简介"
        int yearsOfExperience "从业年数"
        string story "从业故事"
        string avatar "头像URL"
    }
    QUIZ_QUESTION {
        int id PK "题目ID"
        string question "题干"
        string[] options "4个选项"
        int correctIndex "正确答案索引"
        string explanation "答案解析"
    }
    USER_PROFILE {
        string[] viewedIds "已浏览项目ID列表"
        Object scores "项目ID:最高分映射"
        string[] favoriteIds "收藏项目ID列表"
        int totalMinutes "累计学习分钟数"
    }
```

### 4.2 类型定义 (TypeScript)

```typescript
type HeritageLevel = '国家级' | '省级'
type HeritageCategory = '传统美术' | '传统戏剧' | '传统技艺'

interface CraftStep {
  stepNumber: number
  title: string
  description: string
}

interface Inheritor {
  name: string
  intro: string
  yearsOfExperience: number
  story: string
  avatar: string
}

interface QuizQuestion {
  id: number
  question: string
  options: [string, string, string, string]
  correctIndex: number
  explanation: string
}

interface HeritageItem {
  id: string
  name: string
  level: HeritageLevel
  category: HeritageCategory
  intro: string
  history: string
  images: string[]
  craftSteps: CraftStep[]
  inheritor: Inheritor
  quiz: QuizQuestion[]
}

interface UserState {
  viewedIds: string[]
  scores: Record<string, number>
  favoriteIds: string[]
  totalMinutes: number
  theme: 'light' | 'dark'
}
```

## 5. localStorage Key 定义

| Key | 说明 | 存储结构 |
|-----|------|----------|
| `heritage_theme` | 主题偏好 | `'light' \| 'dark'` |
| `heritage_user` | 用户学习数据 | `UserState` 对象 JSON |

## 6. 项目目录结构

```
t85/
├── src/
│   ├── assets/              # 静态资源、全局样式
│   │   ├── styles/
│   │   │   ├── variables.scss   # CSS变量/主题色
│   │   │   ├── global.scss      # 全局样式、重置样式
│   │   │   └── mixins.scss      # SCSS混入
│   │   └── images/          # 本地图片资源
│   ├── components/          # 通用可复用组件
│   │   ├── BannerCarousel.vue
│   │   ├── HeritageCard.vue
│   │   ├── FilterTags.vue
│   │   ├── Stepper.vue
│   │   ├── ImageGallery.vue
│   │   ├── RadarChart.vue
│   │   ├── ThemeToggle.vue
│   │   ├── TabBar.vue           # 移动端底部导航
│   │   └── NavBar.vue           # 顶部导航
│   ├── data/                # Mock数据
│   │   ├── heritageData.ts      # 8个非遗项目完整数据
│   │   └── bannerData.ts        # Banner数据
│   ├── router/              # 路由配置
│   │   └── index.ts
│   ├── stores/              # Pinia状态管理
│   │   ├── theme.ts            # 主题状态
│   │   ├── user.ts             # 用户学习进度/收藏
│   │   └── heritage.ts         # 非遗数据管理
│   ├── types/               # TypeScript类型定义
│   │   └── index.ts
│   ├── utils/               # 工具函数
│   │   └── storage.ts          # localStorage封装
│   ├── views/               # 页面级组件
│   │   ├── HomeView.vue
│   │   ├── DetailView.vue
│   │   ├── QuizView.vue
│   │   ├── ProfileView.vue
│   │   └── FavoritesView.vue
│   ├── App.vue
│   └── main.ts
├── public/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── package.json
└── README.md
```
