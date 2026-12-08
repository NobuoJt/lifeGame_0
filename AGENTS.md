# AGENTS.md

## このリポジトリについて

- React + TypeScript + Vite のライフゲーム（`lifegame-0.pages.dev`）。
- 本体 UI は上部 90% の盤面と下部 10% のメニュー。Option 画面に設定とヘルプを統合している。
- 公開先は Cloudflare Pages。Service Worker は持たない（追加しない）。

## コマンド

```sh
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm test
pnpm run licenses   # OSS 一覧を src/generated/licenses.json に生成
```

- 検証は `pnpm lint` → `pnpm build` → `pnpm test` の順で通す。
- `npm` / `yarn` を使わない。ロックファイルは `pnpm-lock.yaml` のみ。

## 構成

| パス | 役割 |
|---|---|
| `src/App.tsx` | ゲーム本体・Option（テーマ / ヘルプ / カラー設定） |
| `src/theme.ts` | UI テーマの選択肢・保存・`<html>` への適用 |
| `src/index.css` | テーマごとの CSS 変数とベーススタイル |
| `src/App.css` | 盤面・メニュー・各画面のレイアウト |
| `src/generated/licenses.json` | `pnpm licenses list --prod --json` の生成物 |
| `licenses/` | `pnpm run license-check` が保存するライセンス本文 |

## UI の決まり

- UI テーマは **Dark（オリジナル）/ マテリアルデザイン / デジタル庁 / smartHR**。
  カラーモードは **システム設定 / ライト / ダーク**。既定は Dark × ダーク。
- テーマは `<html>` の `data-theme` と `data-color-mode` で切り替え、`color-scheme` と
  `<meta name="theme-color">` を更新する。設定は `localStorage` に保存する。
- 色は `src/index.css` の CSS 変数だけで定義し、コンポーネントに直書きしない。
  盤面の生死カラーは利用者設定なのでテーマ変数に含めない。
- Option の Help / Info に使い方、本体バージョン、`Service Worker: なし`、著作権、本体ライセンス、
  OSS 一覧（折りたたみ）を表示する。
- OSS 一覧は手書きしない。依存を変えたら `pnpm run licenses` で再生成してコミットする。
- アプリのコード・UI・設定を変えたら同じコミットで `package.json` の patch を +1 する。

## Git

- デフォルトブランチは `main`。Conventional Commits（要約は日本語）。
- 秘密情報・`.env`・ビルド成果物（`dist/`）をコミットしない。

## 肥大化の抑制

- 追加より先に削る。置き換えた記述、使わなくなった script / flag / 依存 / 互換コードは同じコミットで削除する。
- 日付入りの分析は結論だけ本体へ、詳細は `docs/archive/YYYY/` へ移す。
- 予算・archive・削除の手順: `~/server-build/docs/PROJECT-RULES.md` §16 と `~/server-build/docs/runbooks/hygiene.md`。
  検出は `~/server-build/scripts/nobuo-hygiene`、スキルは `repo-hygiene`。
