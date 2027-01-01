# 給 Antigravity 的固定指令

使用者每次只需貼這一句：

> pull tasks 分支，讀取 tasks/ 裡最新一則狀態為「待執行」的任務檔，照規格執行。成果放 results/<任務編號>/，執行報告寫回任務檔，狀態改為「待驗收」，推回 tasks 分支。不要改 gh-pages 分支。

## 執行原則
- 照任務檔的規格與驗收標準做，不自行擴大範圍。
- 繁體中文介面；單檔 HTML 優先、本地 localStorage、離線可用。
- PWA 規則：專屬圖標（圖案＋顏色可分辨，不用單一字母）、專屬 splash background_color、manifest 專屬 id 與 scope（scope "./"、start_url "./"）、同層並列路徑不巢狀。
- 搬移用移動不用複製，清除殘留。
- 報告寫明：做了什麼、檔案清單、如何驗證、未完成或不確定事項。
