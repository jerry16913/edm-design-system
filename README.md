# EDM Design System

全圖式 EDM 自動拼接 + 測試發送系統。

## 專案簡介

一套後台系統，用於建立、編輯與發送全圖式電子報 (EDM)。主要流程：

1. 建立 EDM 專案
2. 上傳主視覺 (KV) 圖片
3. 建立產品卡片（產品圖片 + 文字組成視覺卡片）
4. 上傳頁尾 (Footer) 圖片
5. 系統自動將 KV + 產品卡 + Footer 垂直拼接為一張長圖
6. 設定各區塊的點擊連結
7. 產生 HTML EDM
8. 發送測試信
9. 保存版本與紀錄

## 技術棧

- **前端框架**：Next.js 16 + TypeScript + Tailwind CSS v4
- **UI 元件庫**：shadcn/ui (base-ui)
- **狀態管理**：Zustand
- **拖曳排序**：@dnd-kit
- **圖片上傳**：react-dropzone
- **圖示**：lucide-react
- **資料庫**：Cloudflare D1（規劃中）
- **檔案儲存**：Cloudflare R2（規劃中）
- **郵件服務**：Resend（規劃中）
- **圖片處理**：sharp（規劃中）
- **卡片轉圖**：Playwright（規劃中）
- **部署**：Cloudflare Workers

## 功能

### 已完成（UI）

- 專案 CRUD（建立、檢視、刪除）
- EDM 編輯器（左右兩欄：編輯區 + 即時預覽）
- KV / Footer 圖片上傳（拖放 + 點擊）
- 產品卡新增、編輯、刪除
- 產品卡拖曳排序
- 各區塊連結設定
- 預覽面板（垂直拼接預覽）
- 測試寄送對話框
- 版本紀錄頁
- 發送紀錄頁
- 全介面繁體中文化

### 規劃中（後端）

- Cloudflare D1 資料庫
- Cloudflare R2 圖片儲存
- 產品卡轉圖（Playwright）
- 自動拼接長圖（sharp）
- HTML EDM 生成
- Resend 測試寄送
- 版本管理

## 開發

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 建置
npm run build

# 啟動生產伺服器
npm start

# 程式碼檢查
npm run lint
```

開啟 [http://localhost:3000](http://localhost:3000) 即可查看。

## 專案結構

```
src/
  app/
    layout.tsx                  # 根佈局（Sidebar + TooltipProvider）
    page.tsx                    # 首頁（導向 /projects）
    projects/
      page.tsx                  # 專案列表
      [projectId]/
        page.tsx                # EDM 編輯器（核心頁面）
        versions/page.tsx       # 版本紀錄
        sends/page.tsx          # 發送紀錄
  components/
    layout/                     # 佈局元件（Sidebar、Header）
    projects/                   # 專案相關元件
    editor/                     # 編輯器元件（KV、產品卡、Footer、預覽）
    shared/                     # 共用元件（上傳區、空狀態）
    send/                       # 寄送相關元件
    ui/                         # shadcn/ui 元件
  lib/
    types.ts                    # TypeScript 型別定義
    mock-data.ts                # Mock 資料
    store/
      edm-store.ts              # 編輯器狀態管理（Zustand）
      projects-store.ts         # 專案列表狀態管理
```

## 資料表（規劃中）

| 資料表 | 說明 |
|--------|------|
| edm_projects | EDM 專案 |
| edm_assets | 圖片資源（KV、產品卡、Footer） |
| edm_product_cards | 產品卡資料 |
| edm_versions | EDM 版本 |
| edm_test_sends | 測試發送紀錄 |

## 部署

部署至 Cloudflare Workers：

```bash
npm run deploy
```
