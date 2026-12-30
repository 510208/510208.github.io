import { cva } from "class-variance-authority";

// 兩種框架共用變體，避免原生 Astro 載入 React 模組。
export const focusStyles = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-50";

export const buttonVariants = cva(
  `inline-flex shrink-0 items-center justify-center whitespace-normal font-bold transition-colors motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 ${focusStyles}`,
  {
    variants: {
      variant: {
        default: "bg-stone-50 text-stone-950 hover:bg-stone-200",
        secondary: "bg-stone-800 text-stone-50 hover:bg-stone-700",
        outline: "border border-stone-800 bg-stone-900 text-stone-50 hover:bg-stone-800",
        ghost: "text-stone-50 hover:bg-stone-800",
        destructive: "bg-red-950 text-red-200 hover:bg-red-900",
        link: "text-stone-50 underline underline-offset-4 hover:text-stone-300",
      },
      shape: { pill: "rounded-full", rounded: "rounded-lg" },
      size: {
        default: "min-h-[33px] gap-4 py-2 pl-4 pr-4 text-sm leading-[17px] [&_svg]:size-4",
        sm: "min-h-6 gap-2 py-1 pl-3 pr-4 text-[10px] leading-[14px] [&_svg]:size-3.5",
        xs: "min-h-6 gap-2 py-1 pl-3 pr-4 text-[10px] leading-[14px] [&_svg]:size-3.5",
        lg: "min-h-12 min-w-[150px] justify-between gap-4 px-4 py-3 text-xl leading-6 [&_svg]:size-6",
        icon: "min-h-8 min-w-8 p-2 [&_svg]:size-4",
        "icon-sm": "min-h-[26px] min-w-[26px] p-1.5 [&_svg]:size-3.5",
        "icon-xs": "min-h-[26px] min-w-[26px] p-1.5 [&_svg]:size-3.5",
        "icon-lg": "min-h-12 min-w-12 p-3 [&_svg]:size-6",
        "icon-hero": "min-h-12 min-w-12 p-3 [&_svg]:size-6",
      },
    },
    compoundVariants: [
      { shape: "rounded", size: "lg", variant: "default", class: "min-h-11 rounded-xl px-3 py-2.5" },
      { shape: "rounded", size: "default", variant: "default", class: "min-h-[29px] py-1.5 pl-2 pr-4" },
      { shape: "rounded", size: ["sm", "xs"], class: "rounded-md pl-1.5 pr-3" },
      { shape: "rounded", size: ["icon-lg", "icon-hero"], class: "rounded-xl" },
      { shape: "rounded", size: ["icon-lg", "icon-hero"], variant: "default", class: "min-h-11 min-w-11 p-2.5" },
      { shape: "rounded", size: "icon", variant: "default", class: "min-h-7 min-w-7 p-1.5" },
      { shape: "rounded", size: ["icon-sm", "icon-xs"], class: "rounded-md" },
      { variant: ["outline", "ghost"], size: "default", class: "px-4" },
      { variant: "outline", size: "lg", class: "min-h-[50px]" },
      { variant: "outline", size: "default", class: "min-h-[35px]" },
      { variant: "outline", size: ["icon-lg", "icon-hero"], class: "min-h-[50px] min-w-[50px]" },
      { variant: "outline", size: "icon", class: "min-h-[34px] min-w-[34px]" },
      { variant: "outline", size: ["icon-sm", "icon-xs"], class: "min-h-7 min-w-7" },
    ],
    defaultVariants: { variant: "default", size: "default", shape: "pill" },
  },
);

// 設計稿的深色與警告文字對比不足，使用較亮文字達到 AA 的 4.5:1。
export const badgeVariants = cva(
  `inline-flex w-fit max-w-full items-center justify-center gap-1 rounded-full border font-normal [&_svg]:shrink-0 ${focusStyles} [&:is(a,button)]:min-h-6`,
  {
    variants: {
      variant: {
        default: "border-stone-300 bg-stone-100 text-stone-950",
        dark: "border-stone-700 bg-stone-800 text-stone-300",
        secondary: "border-stone-800 bg-stone-900 text-stone-300",
        warning: "border-red-900 bg-red-950 text-red-300",
        destructive: "border-red-900 bg-red-950 text-red-300",
        ghost: "border-transparent text-stone-300",
        outline: "border-stone-700 text-stone-300",
        link: "border-transparent text-stone-300 underline underline-offset-4",
      },
      size: {
        default: "min-h-6 px-2 py-0.5 text-xs leading-3 [&_svg]:size-3.5 has-[>svg]:pl-0.5",
        lg: "min-h-7 px-6 py-[3px] text-sm leading-5 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export const cardVariants = cva(
  "sh-cursor-interactive relative flex min-w-0 flex-col gap-4 rounded-2xl bg-stone-900 py-4 text-stone-50",
  {
    variants: {
      bordered: { true: "border border-stone-800", false: "border-0" },
      flush: { true: "gap-0 py-0", false: "" },
    },
    defaultVariants: { bordered: true, flush: false },
  },
);

export const cardParts = {
  header: "relative grid auto-rows-min items-start gap-2 px-5",
  title: "text-lg leading-normal font-semibold",
  description: "text-sm leading-relaxed text-stone-300",
  action: "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
  content: "relative px-5",
  footer: "relative flex items-center px-5",
  media: "overflow-hidden rounded-t-[inherit] [&>img]:w-full [&>img]:object-cover",
};
