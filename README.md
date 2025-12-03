# SampleWebpageProject

TypeScript + React (Vite) で作成したシンプルな Hello World Web ページを GitHub Pages で公開するためのサンプルです。

## 必要要件
- Node.js v18 以上
- npm v9 以上

## セットアップ
```bash
npm install
```

## 開発サーバー
```bash
npm run dev
```
ブラウザで `http://localhost:5173` を開きます。

## ビルド
```bash
npm run build
```
生成物は `dist/` に出力されます。

## GitHub Pages デプロイ
リポジトリ: https://github.com/Yujiro-Ito/SampleWebpageProject

1. GitHub の Settings > Pages で **Deploy from a branch** を選択し、`gh-pages` ブランチ / `/(root)` を指定。
2. ローカルで以下を実行し、`dist/` ディレクトリを `gh-pages` ブランチへ公開します。
    ```bash
    npm run deploy
    ```
3. 公開 URL: https://yujiro-ito.github.io/SampleWebpageProject/

`package.json` の `homepage` と `vite.config.ts` の `base` は上記 URL を前提に設定しています。
