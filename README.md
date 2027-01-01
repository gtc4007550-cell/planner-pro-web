# 棠的開發項目（`web-app`）

GitHub Pages 單一儲存庫、多支免安裝 PWA 並列架構。  
線上入口：https://gtc4007550-cell.github.io/web-app/

## 應用一覽

| 應用 | 路徑 | 說明 | `localStorage` 儲存鍵 | Service Worker 快取前綴 |
| :--- | :--- | :--- | :--- | :--- |
| 入口頁 | `/` | 專案總覽與啟動器（`scope: ./index.html`） | — | —（`sw.js` 為舊版停用腳本） |
| Planner Pro | `/planner/` | 行事曆、任務、筆記與番茄鐘 | `planner_pro_web_v2`（相容 `v1`） | `planner-pro-pwa-` |
| Springpad Classic | `/springpad/` | 2013–2014 經典收集簿與筆記重製版 | `springpad_classic_v45_data` | `springpad-classic-pwa-` |
| 新蛋日記 | `/new-egg-journal/` | 一天一頁數位子彈筆記 | `new_egg_journal_v1` | `new-egg-journal-` |
| Things | `/things/` | Things 風格繁體中文任務管理 | `things_zh_v1` | `things-zh-` |
| 備份中心 | `/backup/` | 同網域 `localStorage` 統一匯出與還原 | 讀寫以上全部及其他同網域鍵 | `backup-center-` |
| 白銀儀表板 | `/silver/` | 精簡白銀市場燈號與判讀（靜態更新） | — | `silver-dashboard-` |

> `tiddlywiki/` 為未列在入口頁的 5 套 TiddlyWiki 手機主題預覽（約 13 MB）。選定保留項目後，建議將其他預覽移除或移至獨立儲存庫。

## 新增或更新應用的慣例

1. **獨立 PWA 身分**：每個子資料夾設定獨立 `id`（`/web-app/<app>/`）、`start_url: "./"`、`scope: "./"`。
2. **Service Worker 快取隔離**：所有應用共用 `gtc4007550-cell.github.io` 同一個 origin，`activate` 清快取時**務必只刪自己前綴**（`key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME`），避免誤刪其他應用的離線快取。
3. **圖示規格**：每個應用提供 `icon.svg` 與 `icons/` 下的 `apple-touch-icon.png`（180×180，滿版不圓角）、`icon-192.png`、`icon-512.png`、`icon-maskable-512.png`（滿版安全區）。
4. **資料配額**：同網域所有應用共用瀏覽器 `localStorage` 配額（通常約 5 MB），請定期使用 [備份中心](https://gtc4007550-cell.github.io/web-app/backup/) 匯出 JSON 備份。
5. **批次提交**：GitHub Pages 每次推送都會觸發建置，修改多檔時建議一次 commit 推送。
