# IgxGrid ヘッダーの高さを指定する。

IgxGrid のヘッダーの高さを、CSS で小さくするサンプルです。
ヘッダーを構成する要素に、高さに関する CSS を指定すると、ヘッダーの高さを変えられます。

詳しい解説は、KB 記事「[IgxGrid ヘッダーの高さを指定する。](https://kb.jp.infragistics.com/?p=5649)」を参照してください。

## ポイント

- [src/app/home/home.scss](src/app/home/home.scss): ヘッダーを構成する要素 (`.igx-grid-th`、`.igx-grid-th__title`、`.igx-grid-th__icons`) に、高さを 20px にする CSS を指定しています。
- [src/app/home/home.html](src/app/home/home.html): `rowHeight` を 20px にし、グリッドのサイズを `--ig-size` で小さくしています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
