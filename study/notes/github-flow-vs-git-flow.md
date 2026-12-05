# GitHub Flow と Git Flow（学習メモ）

## GitHub Flow

- ブランチは `main` と、作業ごとの短いブランチだけ
- `main` は、いつでもデプロイできる状態に保つ
- 流れ: ブランチを作る → コミットする → Pull Request を開く → レビューを受ける → `main` にマージする → デプロイする
- 小さく速く、継続的にリリースするチーム向け

## Git Flow

- 長く生きるブランチが2本ある: `main`（リリース済み）と `develop`（次のリリースの統合先）
- 作業用のブランチが3種類ある
  - `feature/*`: 新機能。`develop` から分岐して、`develop` に戻す
  - `release/*`: リリース準備。`develop` から分岐して、`main` と `develop` に戻す
  - `hotfix/*`: 緊急修正。`main` から分岐して、`main` と `develop` に戻す
- バージョンを区切ってリリースするチーム向け

## 違いのまとめ

| 観点 | GitHub Flow | Git Flow |
| ---- | ----------- | -------- |
| 長く生きるブランチ | `main` のみ | `main` と `develop` |
| リリース準備の専用ブランチ | なし | `release/*` |
| 緊急修正 | 通常と同じ流れ | `hotfix/*` |
| 向いているリリース | 継続的 | 区切りごと |
