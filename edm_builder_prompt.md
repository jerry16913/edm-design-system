# 全圖式 EDM 自動拼接 + 測試發送系統（開發提示詞）

請幫我開發一套「全圖式 EDM 自動拼接 + 測試發送系統」。

## 專案目標
我要做一套後台系統，流程如下：

1. 建立 EDM 專案
2. 上傳 KV 圖
3. 依產品資料建立多個產品卡圖片
   - 每張產品卡是「產品圖片 + 文字」組成的視覺卡片
   - 可先用 HTML/CSS 版型產生，再輸出成圖片
4. 上傳 footer 圖
5. 系統將：
   - KV
   - 多張產品卡
   - footer
   自動依順序垂直拼接成一張長圖 master image
6. 使用者可設定每個區塊的連結
7. 系統產生 HTML EDM
8. 發送測試信
9. 保存版本與紀錄

## 技術要求
- Next.js + TypeScript + Tailwind
- Cloudflare D1
- Cloudflare R2
- Resend
- sharp（圖片處理）
- Playwright（卡片轉圖）

## MVP 功能
- 專案 CRUD
- 上傳 KV / footer / 產品圖
- 建立產品卡
- 卡片轉圖
- 自動拼接長圖
- HTML 生成
- 測試寄送
- 發送紀錄

## 資料表
- edm_projects
- edm_assets
- edm_product_cards
- edm_versions
- edm_test_sends

## 輸出內容
請提供：
1. PRD
2. 架構
3. D1 schema
4. API 設計
5. 頁面規劃
6. 專案結構
7. 開發 phase
8. 核心程式碼
9. 風險與 TODO
