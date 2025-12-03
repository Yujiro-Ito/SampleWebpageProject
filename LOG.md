## 開発ログ

1. Vite React-TS テンプレートを作成し、`npm install` で依存関係を導入。
2. `src/App.tsx` と `src/App.css` を更新し、ヒーローセクション＋手順リストを持つ Hello World UI を実装。
3. `package.json` に GitHub Pages 向け `homepage` と `predeploy` / `deploy` スクリプトを追加し、`gh-pages` を導入。`vite.config.ts` で `base` を `/SampleWebpageProject/` に設定。
4. `README.md` を整備し、セットアップ・ローカル開発・ビルド・GitHub Pages デプロイの手順を追記。
5. 参考：デプロイは `npm run deploy` で `dist/` を `gh-pages` ブランチに公開する。GitHub Pages 設定で `gh-pages` / root を選択。

