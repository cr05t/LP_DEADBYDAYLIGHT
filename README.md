
# DEAD BY DAYLIGHT

これは Display App Code のコードバンドルです。元のプロジェクトは https://www.figma.com/design/mPfd6Tx5NEkqml9rXGn0LW/Display-App-Code にあります。

## 実行方法

- 依存関係をインストール: `npm i`
- 開発サーバーを起動: `npm run dev`

## ポート8080でLAN共有する手順

- すでに8080を使っているプロセスを停止（例: `python -m http.server`）: `Stop-Process -Name python -Force`（PowerShell。管理者が必要な場合あり）
- Viteを0.0.0.0で起動: `npm run dev -- --host --port 8080`
- Windowsファイアウォールで許可（管理者PowerShell）: `netsh advfirewall firewall add rule name="LPDBD-HTTP-8080" dir=in action=allow protocol=TCP localport=8080`
- LAN内で共有するURLの例: `http://<あなたのIP>:8080`（`<あなたのIP>` を自分のLAN IPに置き換え）
  