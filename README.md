# neko_sim

猫の個体群シミュレーションをブラウザで可視化する React + Vite アプリです。

- ネットワーク表示でオス/メスや状態を確認
- 個体数推移グラフで週ごとの変化を確認
- 環境収容力(K)と幼若死亡率係数をスライダーで調整
- 全期間の総死亡数を表示

## 必要環境

- Node.js 20 以上を推奨
- npm

## ローカル実行

依存関係をインストール:

```bash
npm install
```

開発サーバー起動:

```bash
npm run dev
```

ブラウザで次を開く:

```text
http://localhost:5173/
```

## ビルド

```bash
npm run build
```

## 主なパラメータ

- 環境収容力 (K): 収容可能な個体数の目安
- 幼若死亡率係数: 子猫期の死亡確率にかかる係数
- 繁殖期間長: 表示のみ(現在は固定)
- 同腹子数: 表示のみ(現在は固定)

## GitHub Pages 公開

このリポジトリは GitHub Actions で Pages デプロイする前提です。

1. GitHub リポジトリの Settings -> Pages を開く
2. Source を GitHub Actions に設定
3. main ブランチへ push
4. Actions の Deploy to GitHub Pages が成功したら公開

公開URLの例:

```text
https://meme2wsx.github.io/neko_sim/
```


