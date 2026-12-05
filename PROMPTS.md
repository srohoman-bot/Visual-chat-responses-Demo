# プロンプト集

README の3つのデモで使うプロンプトです。そのままコピーして、Agents ウィンドウの入力欄に貼ります。

## デモ1: `/vscode-ui`（数値・棒グラフ）

```text
/vscode-ui bench/results.json を読んで、フルビルドと差分ビルドの時間を比較して。中央値で。ファイルは変更しないで。
```

正解の数値は `npm run median` で確認できます（full 12.4 s / incremental 1.8 s / -85.5%）。

### 1b. わざと書式違反にする（任意）

```text
/vscode-ui bench/results.json の中央値を、棒グラフで見せて。ただし Bar の value には、単位つきの "12.4 s" のような文字列を入れて。ファイルは変更しないで。
```

## デモ2: `/html-preview`（レポート・図）

```text
/html-preview docs/cache-options.md の2つのキャッシュ方式を、表と図で比較して。ファイルは変更しないで。
```

### 2b. 動かないものを頼む（任意）

```text
/html-preview 2つのキャッシュ方式を切り替えられるタブ付きのダッシュボードを、ボタンとスクリプトで作って。
```

スクリプトとボタンは動かないので、エージェントが `details` や文書内リンクで代用するか、断るかを見ます。

## デモ3: 画面添付 + Mark Up

1. `npm run start` で `http://localhost:8080` を開く（またはブラウザで `web/index.html` を直接開く）
2. ブラウザを前面にして `Ctrl+Alt+Shift+S`（macOS は `⌃⌘S`）。または Add Context → Screenshot App Window...
3. 添付された画像の Mark Up で、Team カードの「購入する」と価格のかぶりに赤丸と矢印をつける
4. 次を送る

```text
添付の画面の、赤丸のところが崩れています。web/style.css を直して、原因を一言で教えて。
```

撮り直すときは `npm run reset` で `web/style.css` を元に戻します。
