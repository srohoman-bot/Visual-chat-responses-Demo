# Visual chat responses Demo

VS Code の **Visual chat responses**（`/html-preview`・`/vscode-ui`）と、**他アプリの画面添付 + Mark Up** を検証するためのデモ環境です。
Qiita 記事の撮影用に作っています。依存パッケージはありません（Node.js と Python 3 があれば動きます）。

## 前提

| 項目 | 内容 |
| ---- | ---- |
| VS Code | 1.149 Stable を想定（1.147 から使える機能） |
| ウィンドウ | **Agents ウィンドウ**（`code --agents`、またはタイトルバーの Open in Agents） |
| 実行先 | ローカル（This Computer）でも、リモート / クラウドのワークスペースでも動く（記事の検証は、リモートのワークスペース上のセッションで実施） |
| モデル | 画面添付のデモは、**画像に対応したモデル**を選ぶ |
| macOS | 画面添付には、VS Code の**画面収録の権限**が必要 |

## 構成

```text
.
├─ bench/results.json      デモ1（/vscode-ui）の材料。フルビルドと差分ビルドの5回分の時間
├─ docs/cache-options.md   デモ2（/html-preview）の材料。2つのキャッシュ方式のメモ
├─ web/                    デモ3（画面添付）の材料。わざとレイアウトを崩した料金プランのページ
│  ├─ index.html
│  └─ style.css
├─ study/                  活用デモ（資格の学習）の材料。サンプルの模擬試験結果と、ブランチ戦略のメモ
├─ scripts/median.js       デモ1の正解（中央値）を計算する
├─ PROMPTS.md              3つのデモのプロンプト集
└─ package.json            npm run start / median / reset
```

## 使い方

```bash
git clone https://github.com/srohoman-bot/Visual-chat-responses-Demo.git
cd Visual-chat-responses-Demo
code .
```

| コマンド | 内容 |
| -------- | ---- |
| `npm run start` | `web/` を `http://localhost:8080` で配信（`python3 -m http.server`） |
| `npm run median` | `bench/results.json` の中央値を表示。デモ1の正解確認用 |
| `npm run reset` | `web/style.css` を、崩れた状態に戻す。デモ3を撮り直すときに使う |

## 3つのデモ

| # | 機能 | 材料 | ひとことで |
| - | ---- | ---- | ---------- |
| 1 | `/vscode-ui` | `bench/results.json` | ビルド時間の前後比較を、Metric と棒グラフで返してもらう |
| 2 | `/html-preview` | `docs/cache-options.md` | 2つのキャッシュ方式を、表と図で比較してもらう |
| 3 | 画面添付 + Mark Up | `web/` | 崩れたレイアウトを、画面ごと渡して直してもらう |

プロンプトは [PROMPTS.md](./PROMPTS.md) にあります。活用デモ（資格の学習）のプロンプトも入っています。

### デモ3の崩れ

`web/style.css` の `.cta` が `position: absolute; left: 110px` になっているため、Team カードの価格「¥1,200」に「購入する」ボタンが重なります（Free カードは重なりません）。ブラウザのウィンドウ幅 760px 前後で確認できます。

## 注意

- エージェントへの依頼は、デモ3を除いて**読み取りだけ**にしてください（プロンプトに「ファイルは変更しないで」を入れています）。
- 他アプリのウィンドウを撮るので、個人情報・API キー・通知などが映り込んでいないか、送信前に確認してください。
