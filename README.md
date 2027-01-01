# Muse × Antigravity 交換站

這條 `tasks` 分支是 Muse（橘子）與 Antigravity 的任務交換站，不發布成網站。

## 流程
1. Muse 把任務寫成 `tasks/TASK-YYYYMMDD-NN.md` 推到本分支。
2. 使用者在 Antigravity 下固定指令（見 ANTIGRAVITY.md）。
3. Antigravity 執行後把成果與報告推回本分支（成果放 `results/TASK-YYYYMMDD-NN/`，報告寫回任務檔的「執行報告」段）。
4. Muse 驗收：通過則部署到正式分支（gh-pages）並回報使用者；不通過則新增修正任務。

## 規則
- 任務檔包含：目標、規格、限制、驗收標準。
- Antigravity 不直接改 gh-pages 正式分支。
- 搬移檔案用移動不用複製，不留殘留檔案。
- 每個 PWA 應用：專屬圖標與載入底色、manifest 專屬 id 與 scope、同層並列路徑、補進入口頁列表。
