# 開発ルール

このリポジトリは個人開発です。全体ルールは `~/server-build/docs/PROJECT-RULES.md` を参照。

- Node.js は **pnpm** を使う（`npm` / `yarn` を混在させない）。
- 依存追加・更新後は `pnpm install` し、`pnpm-lock.yaml` をコミットする。
- 変更前に `pnpm run lint` / `pnpm run build` / `pnpm test` を通す。
- コミットは Conventional Commits: `<type>(<scope>): <要約>`。
- 秘密情報（`.env`、webhook、トークン）をコミットしない。
- 詳細な設計・実装手順はこのリポジトリ内に置く。

## UI・テーマ

- テーマの選択肢と `theme-color` は `src/theme.ts`、色は `src/index.css` の CSS 変数で管理する。
  コンポーネントに色を直書きしない。
- テーマは `<html>` の `data-theme` × `data-color-mode` で切り替え、設定は `localStorage` に保存する。
  既定は現行の Dark × ダーク。`prefers-color-scheme` はカラーモード「システム設定」で使う。
- 盤面の生死カラーは利用者設定なので、UI テーマの変数に含めない。

## ヘルプ・ライセンス

- Option 画面に使い方、本体バージョン、`Service Worker: なし`、著作権、本体ライセンス、
  OSS 一覧をまとめる。Service Worker は追加しない。
- 使用 OSS の一覧は手書きしない。依存を変えたら次を実行し、生成物をコミットする。

```sh
pnpm run licenses
```

- 生成先は `src/generated/licenses.json`。旧来の `licenses/` は `pnpm run license-check` で
  ライセンス本文を保存する用途として残す。
- アプリのコード・UI・設定を変えたコミットでは `package.json` の patch を +1 する。
