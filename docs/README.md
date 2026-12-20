# 加藤 恒 個人サイト

Astro + TypeScript + Tailwind CSS で作った1ページの静的サイトです。GitHub Actions でビルドし、GitHub Pages で公開します。

> ルートの `README.md` は GitHub プロフィールに表示される特別なファイルのため、サイトの手順はこのファイルにまとめています。

公開前に確認が必要な項目は [TODO.md](./TODO.md) にあります。

## セットアップ

必要なもの: Node.js 24（`.nvmrc`）、pnpm

```bash
nvm use
pnpm install
pnpm dev
```

開発サーバーは <http://localhost:4321/hisashi-kato-v2/> で開きます。

| コマンド | 内容 |
| --- | --- |
| `pnpm dev` | 開発サーバー |
| `pnpm build` | 型チェックと本番ビルド（`dist/`） |
| `pnpm preview` | ビルド結果の確認 |
| `pnpm og` | OGP画像とPNGアイコンの再生成（macOSで実行） |

## 内容を変更する

文言はすべて `src/data/` にあります。コンポーネントの修正は不要です。

| 変更したいこと | ファイル |
| --- | --- |
| **募集状況・稼働開始時期・契約条件** | `availability.ts` |
| **メールアドレス・フォーム・SNS** | `socials.ts` |
| プロフィール、キャッチコピー、社会活動 | `profile.ts` |
| 企業の課題、サービス、対応範囲の図 | `services.ts` |
| 代表実績 | `achievements.ts` |
| 職務経歴 | `experiences.ts` |
| 技術スタック | `skills.ts` |
| ページタイトル、説明文、ボタン、ナビゲーション | `site.ts` |

- 募集状況は `availability.ts` の `status` を `open` / `limited` / `closed` に変えると、Hero と Availability の両方に反映されます。
- 連絡先は `null` の間は表示されません。SNSのリンクに `cta` を付けると、問い合わせ用のボタンになります。`email`、`formUrl`、`cta` 付きのリンクが1つもないと「準備中」と表示され、ビルド時に警告が出ます。
- 問い合わせフォームを公開したら `socials.ts` の `formUrl` にURLを入れます。最優先のボタンとして表示されます。
- 実務経験のある領域と、これから取り組みたい領域は分けて書きます（`services.ts` の `exploring`、`availability.ts` の `interests`）。
- 写真は `src/assets/profile.jpg` を差し替えます（縦横比 5:6、位置情報などのEXIFは削除しておく）。
- 氏名やキャッチコピーを変えたら `pnpm og` を実行し、`public/` の画像もコミットしてください。

## 公開する

### 初回のみ

1. リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に変更する
2. `main` に push する

以降は `main` に push するたびに自動で公開されます。Pull Request ではビルドの確認だけを行います。

公開URL: <https://hisashi-kato-v2.github.io/hisashi-kato-v2/>

### 独自ドメインを使う

1. DNS を設定する（[GitHub の手順](https://docs.github.com/ja/pages/configuring-a-custom-domain-for-your-github-pages-site)）
2. **Settings → Pages → Custom domain** にドメインを入力する
3. Actions の「Deploy to GitHub Pages」を再実行する

canonical、OGP、sitemap、リンクのパスは公開先に合わせて自動で切り替わります。コードの変更は不要です。

サブパスで公開している間、`robots.txt` は `/hisashi-kato-v2/robots.txt` に置かれます。クローラーが参照するのはドメイン直下だけなので、有効になるのは独自ドメインの設定後です。それまでは Google Search Console に `sitemap-index.xml` を直接登録してください。

## 構成

```text
src/
├── data/         文言・経歴などのコンテンツ
├── assets/       写真
├── components/   セクションごとの表示
├── layouts/      <head>、SEO、構造化データ
├── pages/        ルーティング、robots.txt
├── lib/          サブパス対応のURL処理
└── styles/       色・書体・アニメーション
```

配色と書体は `src/styles/global.css` の `@theme` で管理しています。

## 今後の拡張

- **英語版**: `src/data/` と同じ型のコンテンツ `en` を用意し、`src/pages/en/index.astro` で `<HomePage content={en} />` を表示します。公開時に `Layout.astro` へ `hreflang` を追加してください。
- **ブログ・コラム、個人開発プロダクト**: Astro の Content Collections と `src/pages/` へのページ追加で対応できます。
- **プロジェクト詳細ページ**: `experiences.ts` の各案件に `id` があります。`src/pages/projects/[id].astro` を追加して `getStaticPaths` で使います。
- **アクセス解析**: `src/layouts/Layout.astro` の `<head>` に計測タグを追加します。Cookie を使うサービスの場合は、プライバシーポリシーと同意の要否も確認してください。
