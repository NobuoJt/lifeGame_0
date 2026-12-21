# lifeGame_0 — docs

このリポジトリのドキュメント入口。遊び方・UI・既知のバグは `../README.md`、実装上の決まりは `../AGENTS.md` を正とする。

## 役割

- ブラウザで動くライフゲーム。React + TypeScript + Vite の静的 SPA。
- 公開: `https://lifegame.nobuo.pgw.jp/`（Cloudflare Pages `lifegame-0.pages.dev`）。
- 本体バージョン: `../package.json` の `version`（2026-12-21 時点 `1.0.12`）。

## 開発

```sh
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm test
pnpm licenses
```

- Node 24 / pnpm。`npm` / `yarn` を使わない。
- `typecheck` は `tsc -b --noEmit` で通す。
- CI: `.github/workflows/ci.yml` が lint → typecheck → build → test を実行する。
- 配信は Cloudflare Pages。CI 自体はデプロイを行わない。

## 構成

| パス | 内容 |
|---|---|
| `src/App.tsx` | ゲーム本体と Option（設定・ヘルプ・テーマ） |
| `src/theme.ts` | テーマの選択肢・保存・`<html>` への適用 |
| `src/index.css` / `src/App.css` | テーマ変数とレイアウト |
| `test/` | `node --test` のテスト |
| `../README.md` | 遊び方、画面説明、既知のバグ、開発情報 |
| `../AGENTS.md` | エージェント向けの構成・UI 規約・検証手順 |

## 運用

- サーバー上の unit は無い。公開・TLS・DNS は Cloudflare Pages と `~/server-build/docs/SERVICE.md` を正とする。
- ロールバックは Cloudflare Pages のデプロイ履歴、または `git revert` で行う。
- Service Worker は持たない（追加しない）。

## 既知の制約

- 既知のバグは `../README.md`「既知のバグ」に集約している。
- 詳細な設計書・運用手順はまだ無い。必要になったら `architecture.md` / `operations.md` / `completion-log.md` を追加する。

## 参照

- `../README.md`
- `../AGENTS.md`
- `~/server-build/docs/SERVICE.md`（公開 URL・Pages）
