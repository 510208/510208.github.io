// Astro 與 React 共用色彩、間距及狀態樣式，避免兩套選單逐漸分歧。
export const dropdownStyles = {
  content:
    "z-60 min-w-44 overflow-x-hidden overflow-y-auto rounded-lg border border-stone-700 bg-stone-900 p-1 text-sm text-stone-100 shadow-xl outline-none",
  item: "relative flex min-h-9 w-full cursor-default items-center gap-2 rounded-sm px-3 py-2 text-left text-sm leading-5 break-words outline-none select-none focus:bg-stone-800 data-[highlighted]:bg-stone-800 data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[variant=destructive]:text-red-300 data-[variant=destructive]:focus:bg-red-950 data-[variant=destructive]:data-[highlighted]:bg-red-950 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  label: "px-3 py-2 text-xs font-semibold text-stone-400",
  separator: "my-1 h-px bg-stone-700",
  indicator:
    "pointer-events-none absolute left-2 flex size-4 items-center justify-center",
  shortcut: "ml-auto pl-4 text-xs tracking-widest text-stone-400",
};
