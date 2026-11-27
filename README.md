# 虹響 NIJIKYO — v0.3.0 開発版

[![PLAY NOW - ブラウザで遊ぶ](https://img.shields.io/badge/PLAY_NOW-ブラウザで遊ぶ-e53935?style=for-the-badge&logo=github)](https://zeas0608.github.io/Taiko_Shiroto/)

**[ブラウザで遊ぶ（iPad・スマホ・PC）](https://zeas0608.github.io/Taiko_Shiroto/)**

GitHub Pagesの公開設定完了後に利用できます。

非公式の独立したTJAプレイヤーです。外部ライブラリ不要。HTML/CSS/JavaScript、Canvas 2D、Web Audio APIで実装しています。公式ゲームの素材・楽曲は同梱していません。

## v0.3.0 — JpnNijiiro スキン互換
- 選曲画面右下の「曲管理・設定」→「JpnNijiiro スキン」→「スキンZIPを選択」から、手元の OpenTaiko.zip または無圧縮の選曲用素材パックを取り込む。
- `System/JpnNijiiro` 以下の選曲背景・バー・難易度カード・ヘッダー・どんちゃん連番画像・読み込み背景・幕・効果音を直接使用。OtherConfig.ini のジャンル名を取得します。
- 必要なファイルのみ展開し、IndexedDBに保存します。各端末で最初の一度だけ取り込みが必要です。標準スキンへ戻すことも可能です。
- 添付の外部スキンの再配布条件は確認できないため素材本体は公開リポジトリに含みません。OpenTaikoの実行ファイルや市販フォントも同梱しません。
- 演奏中・段位・リザルトのスキン互換性は今後の課題です。元アプリのソースコードは添付ZIPに含まれていないため、画面遷移の処理はWeb版で独自実装しています。
- iPad実機での保存・表示・音声デコードは未検証です。圧縮ZIPが読めない環境では無圧縮パックをご使用ください。

## v0.2.0 — 選曲から演奏開始まで
- 16:9のアーケード型縦スクロール選曲画面に変更。ジャンルフォルダ、曲一覧、難易度の順に進みます。
- 左右カッで選択、ドンで決定。タップ、スワイプ、矢印キーにも対応。
- 曲の試聴、難易度カード、虹色の幕と曲名表示、幕が開いて演奏開始する演出を追加。
- 曲の追加・バックアップ・設定は右下の「曲管理・設定」から利用できます。
- 参考動画の配置と動きに基づく独自描画です。公式の素材そのものは含みません。iPad実機での外観・操作遅延は未検証です。

## 起動
- Windows/macOS: index.html を Chrome または Edge 等で開き、内蔵曲「虹の祭り」を選択して演奏スタート。ローカルファイル起動では保存やPWAが制限される場合があります。
- 推奨: このフォルダで `python -m http.server 8000` を実行して `http://localhost:8000` を開く。
- iPhone/iPad/Android: HTTPS上で公開したURLをブラウザで開く。iOS/iPadOSではSafariの共有メニューからホーム画面に追加。OSのファイルプレビューから直接実行する方式は非推奨。
- GitHub Pages: リポジトリのルートに index.html, arcade.js, arcade.css, arcade-pattern.svg, sw.js, manifest.webmanifest, icon.svg を置き、Settings > Pages > Deploy from a branch > main / root を設定する。公開URLはGitHubの設定完了後に表示されます。

## 操作
- D: 左カッ / F: 左ドン / J: 右ドン / K: 右カッ。Esc: 一時停止・戻る。Space: 演奏中に一時停止。練習中のR: リトライ。
- カッで選曲、ドンで決定。マウス・タッチで各画面を操作。ゲームパッドの入力割当は設定から行います。タッチ操作は設定で常時表示可能。
- 通常演奏、練習、段位道場の3モード。通常演奏で連続選曲にチェックすると3曲で1セット。

## 譜面読み込み
- TJAとWAVEで指定された音源をまとめて選択、またはZIP/フォルダを読み込む。UTF-8・Shift-JISに対応。ZIPは一般的な無圧縮/deflate、非暗号化、ZIP64非対応。解凍後の対象ファイル合計500MB制限。
- 段位は COURSE:Dan / COURSE:6 を自動識別し、段位道場に表示。#NEXTSONG と EXAM を読み込み。段位名、課題、条件の手動登録機能はありません。
- EXAMの jp=良、jg=可、jb=不可、g=魂ゲージ、s=スコア、r=連打、h=叩けた数、c=最大コンボ、a=精度。m=以上、l=未満。複数曲条件の配列・曲別EXAMは試験実装。派生フォーマットとの差異があり得ます。
- 音源の対応形式はブラウザに依存。音源が足りない場合は該当曲を選択し、追加で音源を読み込む。

## 外部素材の試験対応
設定の「スキン素材を取り込む」で次の名前のファイルまたはZIPを読み込めます。don.png / ka.png / kat.png / note1.png〜note4.png / character.png / don.wav / ka.wav / kat.wav / voice.wav。任意名のキャラクター・打音・ボイスは各追加ボタンから個別に登録できます。現時点では各素材1枠、ボイスは共通の1クリップ。TJAPlayer3のスプライトシートやSkinConfig.iniの全面互換は未実装です。標準の祭り・夜祭りスキンを選択可能。

## 保存・バックアップ
曲・成績・外部素材はIndexedDB、設定はlocalStorageに保存します。設定のバックアップでJSONに書き出し、復元で統合します。ブラウザのサイトデータ削除でデータが消える場合があります。ローカル起動と公開URLの保存領域は別です。

## 現時点の制約
- 本家の厳密な配点・魂ゲージ・大音符の同時打ち・誤色判定・譜面分岐条件は未検証または近似実装です。公式練習と同一精度を保証しません。
- BPMCHANGE、SCROLL（1次元）、MEASURE、DELAY、GOGO、BARLINE、基本分岐、LYRICに対応。BMSCROLL/HBSCROLLは近似。JPOSSCROLL、DIRECTION、SUDDEN、複素スクロール、特殊音符、映像、SENOTEの変更、細かな派生段位命令は未完成です。
- 練習の速度変更は音程も変化します。ピッチ維持、カウントイン精密化、タッチ領域編集、詳細な既存スキン互換、キャラクター/ボイスの複数登録、タタコン機種別対応は今後の課題。
- 選曲画面は参考動画に基づいて改良していますが、公式素材は含まず、演奏画面とリザルトは初期の独自デザインです。本家相当のグラフィック完成度ではありません。
- 実機、HTTPS配信、IndexedDB永続保存、PWAオフライン、物理コントローラー、手動入力遅延の検証は未実施。

## 検証
`node tests/parser-test.cjs` で譜面パーサーのテストを実行できます。ChromiumでHTMLを直接読み込ませた検証では、初期画面、演奏開始、停止・終了、ZIP読み込み、通常譜面のオート全良、2曲段位の金合格、設定画面を確認。ブラウザ環境のナビゲーション制限により実URLでの保存・PWA検証は実施できませんでした。

参考フォーマット: https://iepiweidieng.github.io/TJAPlayer3/tja/ および https://iepiweidieng.github.io/TJAPlayer3/TJAPlayer3-AioiLight-docs/doc/tja
