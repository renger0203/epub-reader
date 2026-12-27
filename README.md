# EPUBリーダー

EPUB・RAR・CBR・ZIP・CBZを、ブラウザの中だけで読むリーダーです。本のファイルは端末の外へ送られません。このリポジトリに本は入っていません。

## iPadで使う

1. Safariで公開先のアドレスを開く
2. 共有ボタン →「その他」→「ホーム画面に追加」→「Webアプリとして開く」をオン →「追加」
3. ホーム画面のアイコンから開き、「本を開く」で本を選ぶ

## 使っている部品

`unrar-worker.js` は node-unrar-js 2.0.2(MIT、Copyright (c) 2017 Jianrong Yu)を含み、これは Alexander Roshal 氏の UnRAR をもとにしています。UnRAR のソースは、RAR の圧縮方式を再現する目的には使えません。
