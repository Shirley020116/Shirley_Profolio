# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # 啟動開發伺服器 (http://localhost:5173)
pnpm build        # TypeScript 編譯 + Vite 打包
pnpm lint         # ESLint 檢查
pnpm preview      # 預覽生產版本
```

## Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Framework** | React | 18.2.0 |
| **Language** | TypeScript | 5.9 |
| **Build Tool** | Vite (rolldown-vite) | 5.4.2 → 7.2.5 |
| **Package Manager** | pnpm | - |
| **Styling** | Tailwind CSS + UnoCSS + SASS | 3.4 / 66.6 |
| **UI Components** | shadcn/ui (new-york style) | - |
| **Animation** | Motion (Framer Motion) | 12.34 |
| **Routing** | React Router DOM | 6.23 |
| **Icons** | Lucide React + React Icons | - |

### Key Features
- **React Compiler** 已啟用 (babel-plugin-react-compiler)
- **Dark Mode** 支援 (Tailwind class strategy)
- **CSS Variables** 用於主題色彩系統
- **animate-ui** registry 整合動畫組件

## Architecture

```
src/
├── main.tsx              # 應用程式進入點 (BrowserRouter)
├── App.tsx               # 路由定義
├── App.css               # Tailwind base + CSS variables
├── Layout/
│   └── MainLayout.tsx    # 全域 Layout (Header + 背景效果)
├── pages/                # 頁面元件
│   ├── Landing.tsx
│   └── AboutMe/
├── components/
│   ├── ui/               # shadcn/ui 組件
│   ├── animate-ui/       # 動畫組件 (primitives + components)
│   └── Header/
├── lib/
│   └── utils.ts          # cn() utility (clsx + tailwind-merge)
├── hooks/                # 自訂 hooks
├── styles/               # SCSS 樣式
│   ├── index.scss
│   ├── theme.scss
│   └── variables.scss
└── assets/               # 靜態資源
```

### Path Alias
- `@/*` → `src/*`

### Styling Architecture
1. **Tailwind CSS** - 主要 utility classes
2. **UnoCSS** - 額外 utility + icons (`uno.css`)
3. **SASS** - 客製化樣式 (`styles/index.scss`)
4. **CSS Variables** - 主題色彩 (定義於 `App.css`)

### Component Conventions
- shadcn/ui 組件位於 `components/ui/`
- 使用 `cn()` 合併 class names
- 動畫使用 `motion` 組件 (framer-motion)

## Color System (CSS Variables)

```css
--background, --foreground
--primary, --secondary, --accent, --muted, --destructive
--card, --popover, --border, --input, --ring
--chart-1 ~ --chart-5
```
