# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# %るん（パーセントるん）

割引計算を簡単にできる Web アプリケーション。

## 🎯 機能

- 割引計算：元価と割引率から割引後価格を自動計算
- 計算履歴の保存・表示
- 履歴削除機能
- レスポンシブ設計

## 🛠️ 使用技術

- フロント：React 18 + Vite + Axios
- バック：Spring Boot + Java + H2 Database

## 🚀 本番環境
- フロント：http://localhost:5173
- バック：http://localhost:8080

## 📋 セットアップ

### フロント側
```bash
npm install
npm run dev
### バック側
```bash
mvn spring-boot:run
