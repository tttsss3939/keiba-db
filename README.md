# 🏇 2歳戦データベース

競馬2歳戦の新馬戦データを蓄積・分析・X投稿用画像生成するWebアプリ。

## セットアップ

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:5173/keiba-db/` を開く。

## GitHub Pages へのデプロイ

1. GitHubに `keiba-db` という名前でリポジトリを作成
2. このフォルダをpush

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/【ユーザー名】/keiba-db.git
git push -u origin main
```

3. GitHub → Settings → Pages → Source を `GitHub Actions` に設定
4. pushするたびに自動でデプロイされる

デプロイ後のURL: `https://【ユーザー名】.github.io/keiba-db/`

## 機能

- **DBタブ**: 馬名・レース・種牡馬での絞り込み検索
- **種牡馬タブ**: 勝率・勝ち上がり率のランキング自動集計
- **レースレベルタブ**: 勝ち上がり率によるレース格付け
- **データ追加タブ**: ClaudeのCSV出力を貼り付けてDB追加
- **投稿作成**: 週末まとめ・種牡馬ランキング・注目馬の画像＋テキスト生成

## データ保存

localStorage に保存されるためブラウザを閉じてもデータが残ります。
複数端末で使う場合は「データ追加」タブからCSVをコピペしてください。

## 毎週の運用フロー

1. netkeibaの2歳戦結果をClaudeに貼り付ける
2. ClaudeがCSV形式に整形して返す
3. このアプリの「データ追加」タブに貼り付ける
4. 「投稿作成」タブでX投稿用画像とテキストを生成
