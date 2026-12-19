# Dropdown Menu

提供 Astro 與 React 操作選單，採用 [Starwind UI](https://starwind.dev/docs/components/dropdown/) 風格的組合式命名，沿用專案深色浮層樣式。React 使用既有 Radix UI；Astro 使用原生自訂元素，必須啟用 JavaScript。兩者預設皆為非 modal，目前不提供子選單。

## Astro

```astro
---
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownCheckboxItem,
} from "@/components/ui/astro/dropdown";
---

<Dropdown id="actions">
  <DropdownTrigger>操作</DropdownTrigger>
  <DropdownContent align="end" aria-label="文章操作">
    <DropdownItem href="/blog/">文章列表</DropdownItem>
    <DropdownCheckboxItem value="notifications" closeOnSelect={false}>
      接收通知
    </DropdownCheckboxItem>
    <DropdownSeparator />
    <DropdownItem value="delete" variant="destructive">刪除</DropdownItem>
  </DropdownContent>
</Dropdown>

<script>
  document.addEventListener("dropdown:select", (event) => {
    const selection = event as CustomEvent;
    if (!(selection.target instanceof HTMLElement)) return;
    if (selection.target.id !== "actions") return;
    if (selection.detail.value === "delete") {
      // 取消選取，交由呼叫端顯示確認介面。
      selection.preventDefault();
    }
  });
</script>
```

`Dropdown` 支援 `defaultOpen`。`DropdownTrigger asChild` 的 slot 必須提供一個按鈕，請將樣式、ID 等屬性直接放在該按鈕上；Astro 版本不合併 wrapper 屬性。

`DropdownContent` 支援 `side`（top/bottom/left/right）、`align`（start/center/end）、`sideOffset`（預設 8）。浮層會移至 body，避免容器裁切，因此請將外觀類別直接設在元件上，不要依賴祖先選擇器。

`DropdownItem` 支援 `href`、`value`、`disabled`、`variant="destructive"`、`inset`、`textValue`、`closeOnSelect`。`textValue` 可指定鍵盤搜尋文字；`closeOnSelect={false}` 可保持開啟。

`DropdownCheckboxItem` 支援 `checked`（boolean 或 `"indeterminate"`）。單選以 `DropdownRadioGroup value="目前值"` 包住帶有 `value` 的 `DropdownRadioItem`。狀態由瀏覽器端更新，若需持久保存，請監聽事件。

根元素會派送冒泡事件：

| 事件                      | detail                           | 用途                                                        |
| ------------------------- | -------------------------------- | ----------------------------------------------------------- |
| `dropdown:select`         | `{ item, value, originalEvent }` | 可取消；preventDefault 會阻止選取、狀態更新、連結導覽及關閉 |
| `dropdown:checked-change` | `{ item, value, checked }`       | 勾選狀態更新                                                |
| `dropdown:value-change`   | `{ group, value }`               | 單選值更新                                                  |
| `dropdown:open-change`    | `{ open }`                       | 開啟狀態更新                                                |

## React

```tsx
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
} from "@/components/ui/dropdown";

export function Actions() {
  return (
    <Dropdown>
      <DropdownTrigger>操作</DropdownTrigger>
      <DropdownContent align="end" aria-label="文章操作">
        <DropdownItem asChild>
          <a href="/blog/">文章列表</a>
        </DropdownItem>
        <DropdownItem onSelect={() => window.print()}>列印</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
```

在 Astro 頁面使用 React 元件時，需加上 `client:load` 等 hydration 指令。

React 沿用 Radix 屬性與事件：根元件支援 `open`、`defaultOpen`、`onOpenChange`；勾選項目使用 `checked` / `onCheckedChange`；單選群組使用 `value` / `onValueChange`。`DropdownItem` 額外支援 `variant="destructive"` 與 `inset`。`asChild` 可整合自訂按鈕或連結。

React 的 `onSelect` 中呼叫 `event.preventDefault()` 可保持選單開啟，但勾選項目仍會觸發 Radix 的狀態更新。這與 Astro 取消整個選取動作的行為不同。

## 共用行為

兩種版本皆提供 `DropdownGroup`、`DropdownLabel`、`DropdownSeparator`、`DropdownShortcut`。Shortcut 僅顯示提示文字，不註冊快捷鍵。

支援 Enter／Space／ArrowDown 開啟、方向鍵移動、Home／End、輸入文字搜尋、Escape 返回觸發按鈕、Tab／Shift+Tab 關閉並移至相鄰可聚焦元素。Astro 額外支援 ArrowUp 開啟並選取最後一項。停用項目會被跳過。

浮層支援視窗邊界調整、長內容捲動、點擊外部關閉，以及減少動態效果偏好。選單與分組應提供適當的 `aria-label` 或 `aria-labelledby`；純圖示觸發按鈕也需要可存取名稱。

元件不內建文案翻譯。請由呼叫端使用專案既有 i18n 機制提供選單標籤與可存取名稱。

## 觸發按鈕變體

Astro 與 React 的 `DropdownTrigger` 皆支援 `variant="outline"`（預設）與 `variant="ghost"`。Ghost 平時不顯示邊框與背景，只在 hover 時顯示背景，並保留鍵盤焦點提示。變體僅影響觸發按鈕，不改變 `DropdownContent` 的外觀。
