# 多語系維護

網站使用 Lingui 6，繁體中文為原文，英文頁面位於 `/en/`。中文網址維持不變；語系由網址決定，不會根據瀏覽器設定強制跳轉。

## 翻譯介面文字

透過電腦上的 fnm 使用 Node.js 24，再執行專案的 pnpm 指令：

```sh
fnm use 24
pnpm i18n:extract
```

編輯 `src/locales/en/messages.po` 的 `msgstr`，保留 `msgid`、自動產生的鍵及插值名稱。例如：

```po
msgid "第 {0} 張，共 {1} 張"
msgstr "Image {0} of {1}"
```

`msgstr` 留白時顯示中文原文。`#. js-lingui-id` 是 Lingui 自動產生的鍵，`#:` 是原始檔案位置。不要手動指定或修改鍵；變更原文會產生新鍵，需要重新確認譯文。

```sh
pnpm i18n:compile
pnpm i18n:status
pnpm dev
pnpm build
```

- `i18n:extract` 擷取文字、保留既有翻譯，並更新待翻譯清單。
- `i18n:compile` 編譯 PO，並更新執行階段的原文與鍵對照。
- `i18n:status` 更新 [待翻譯清單](./pending.md)，不修改 PO。
- `dev` 與 `build` 啟動前會自動擷取及編譯。開發伺服器執行期間修改原文或 PO 後，請執行 `pnpm i18n:extract`、`pnpm i18n:compile`；新增頁面後重新啟動伺服器。

PO 與文件納入版本控制；`messages.ts` 及 `src/i18n/generated/` 為建置產物，不能手動編輯。預先提供的英文只涵蓋語系操作、缺譯與載入提示，其餘由維護者翻譯。

## 新增或修改原文

Astro 模板的中文文字、標題、描述、替代文字與無障礙標籤，會由自訂擷取器及編譯外掛處理；原始檔案繼續保留中文，不必改寫成翻譯鍵。

文字資料中的固定中文字串也會擷取；顯示在 Astro 的文字位置時查詢對應翻譯。`script`、`style`、`code`、`pre` 與 `translate="no"` 區域不做模板轉換。英文字樣、品牌名稱、網址、程式識別值及外部 API／RSS 文章維持原樣。

React 與瀏覽器腳本的動態文字需要在輸出位置呼叫翻譯函式：

```tsx
const { t, text } = useSiteI18n();
const label = t("前往 {name} 專案頁面", { name: project.name });
```

`t()` 接收完整原文句子與插值；`text()` 處理已在目錄中的固定資料文字。不要把插值後的句子交給 `text()`，也不要逐字拼接待翻譯句子。含複雜行內標記、需要改變語序的內容，應明確組織成完整訊息並使用適當的元件標記。

新增 React island 時，以 `withLocale(Component)` 匯出入口，內部使用 `useSiteI18n()`。Astro 編譯外掛會將頁面語系傳入帶有 `client:*` 的元件，讓伺服器輸出與 hydration 一致。瀏覽器腳本則使用 `browserTranslator()`。

## 翻譯文章

文章正文不放入 PO。每個語系各自使用同一層級的資料夾，資料夾名稱對應語系代碼；`src/content/` 根目錄不放文章：

| 中文原文 | 英文翻譯 |
| --- | --- |
| `src/content/zh-Hant/about.mdx` | `src/content/en/about.mdx` |
| `src/content/zh-Hant/projects/lighttp.md` | `src/content/en/projects/lighttp.md` |
| `src/content/zh-Hant/projects/shbn.md` | `src/content/en/projects/shbn.md` |

英文檔存在就視為可發布譯文；未完成時先不要建立該檔，以免遮蔽原文。不存在時英文網址仍可訪問，頁面會顯示英文缺譯提示，正文標示 `lang="zh-Hant"` 並顯示原文。檔案語法錯誤會使建置失敗，不會默默回退。

MDX 若引用帶有翻譯的 Astro 元件，請在中文原檔傳入 `contentLocale="zh-Hant"`；英文檔改用 `contentLocale="en"`。例如 `SectionTitle`、`GameList`。這可避免中文回退文章的內嵌元件被切換成英文。

## 路由與新增語系

新增 `src/pages/` 下的 Astro 頁面會自動建立英文對應路由，包含 `getStaticPaths()` 的動態專案頁面。語系選單使用一般連結，即使停用 JavaScript 仍可切換；啟用時沿用網站的淡入淡出導覽，並尊重減少動態效果設定。

新增語系需要同步更新 Lingui 設定、`src/i18n/config.ts`、runtime 的目錄匯入、Astro 整合的路由、語系選單及 SEO 的 alternate 設定。建置仍為靜態輸出，可沿用 GitHub Pages 工作流程。

參考：[Lingui 自訂擷取器](https://lingui.dev/guides/custom-extractor)、[Lingui 訊息目錄](https://lingui.dev/ref/cli)、[Astro 多語系路由](https://docs.astro.build/en/guides/internationalization/)。
