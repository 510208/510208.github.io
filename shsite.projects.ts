import type { Project } from "@/types/shsite.projects";
import {
  Astro,
  Html5,
  Css,
  Javascript,
  Jquery,
  Nextdotjs,
  Nuxt,
  Nodedotjs,
  Php,
  Python,
  React,
  Tailwindcss,
  Typescript,
  Vite,
  Rust,
  Tauri,
  Vuedotjs,
  Gsap,
} from "simple-icons-astro";

import LigHttpLogo from "@/assets/pages/projects/logos/lighttp.svg";
import SHBlogLogo from "@/assets/pages/projects/logos/shblog-next.svg";
import MinePlayerLogo from "@/assets/pages/projects/logos/mineplayer.svg";
import CFBotLogo from "@/assets/pages/projects/logos/cfbot.svg";

import LigHttpCover from "@/assets/pages/projects/intropage/lighttp/cover.png";
import LigHttpBodyEditor from "@/assets/pages/projects/intropage/lighttp/body-editor.png";
import LigHttpCookieManager from "@/assets/pages/projects/intropage/lighttp/cookie-manager.png";
import LigHttpNewUI from "@/assets/pages/projects/intropage/lighttp/redesigned-ui.png";
import LigHttpTheme from "@/assets/pages/projects/intropage/lighttp/theme.png";

import ShbnCover from "@/assets/pages/projects/intropage/shbn/cover.png";
import ShbnComponents from "@/assets/pages/projects/intropage/shbn/components.png";
import ShbnPages from "@/assets/pages/projects/intropage/shbn/pages.png";

import DdcCover from "@/assets/pages/projects/intropage/ddc-website/cover.png";
import DdcComponents from "@/assets/pages/projects/intropage/ddc-website/components.png";
import DdcPages from "@/assets/pages/projects/intropage/ddc-website/pages.png";
import DdcFoss from "@/assets/pages/projects/intropage/ddc-website/open-source.png";

import SiMcreator from "@/assets/pages/projects/extend_lang_icon/mcreator.webp";
import Visualbasic from "@/assets/pages/projects/extend_lang_icon/vb_net.svg";
import EmFont from "@/assets/pages/projects/extend_lang_icon/emfont.svg";

// status: "on-going" - 仍在開發中
// status: "completed" - 已完成開發
// status: "paused" - 暫停開發
// status: "eol" - 已終止開發，有更佳的替代專案 (End of Life)
// status: "archived" - 已封存，終止開發但沒有更佳的替代專案

// type 為 internal 時才會產生站內頁；images 傳入 assets 圖片匯入值，讓 Astro 最佳化。
export const PROJECTS: Project[] = [
  // LigHTTP
  {
    type: "internal",
    slug: "lighttp",
    logo: LigHttpLogo,
    name: "LigHTTP",
    description:
      "LigHTTP是一款開源的HTTP請求工具，目的是成為Postman的輕量替代方案，提供簡單且高效的HTTP請求體驗。",
    html_url: "https://github.com/510208/lighttp",
    opengraphImageUrl: LigHttpCover,
    images: [
      {
        src: LigHttpCover,
        alt: "介紹與請求操作畫面",
      },
      {
        src: LigHttpBodyEditor,
        alt: "0.7.0版本更新的新Body類型",
      },
      {
        src: LigHttpCookieManager,
        alt: "LigHTTP的Cookie管理器，預設儲存在記憶體中並在關閉時銷毀",
      },
      {
        src: LigHttpNewUI,
        alt: "改善的GUI界面設計",
      },
      {
        src: LigHttpTheme,
        alt: "主題功能的介紹圖",
      },
    ],
    content: "lighttp.md",
    language: [
      { name: "Vue", icon: Vuedotjs },
      { name: "Tauri 2.0", icon: Tauri },
      { name: "TypeScript", icon: Typescript },
      { name: "Rust", icon: Rust },
    ],
    license: "MIT License",
    status: "on-going",
    createdAt: "2026-04-26",
    actions: [
      {
        label: "下載體驗",
        href: "https://github.com/510208/lighttp/releases/latest",
        variant: "default",
        target: "_blank",
      },
      {
        label: "原始碼",
        href: "https://github.com/510208/lighttp",
        variant: "outline",
        target: "_blank",
      },
    ],
  },
  // SHBlog Next
  {
    type: "internal",
    slug: "sh-blog-next",
    logo: SHBlogLogo,
    name: "SHBlog Next",
    description:
      "一款簡潔輕巧、專為亞洲語系內容打造的Astro個人部落格模板，高度可客製化，適合個人部落格使用。",
    html_url: "https://github.com/510208/sh-blog-next",
    opengraphImageUrl:
      "https://repository-images.githubusercontent.com/1107038747/b86c96ae-1a58-4df1-ac7a-3466150f338b",
    images: [
      {
        src: ShbnCover,
        alt: "SHBlog Next的封面",
      },
      {
        src: ShbnComponents,
        alt: "網站的部分構成元件設計一覽",
      },
      {
        src: ShbnPages,
        alt: "網站各主要頁面一覽",
      },
    ],
    content: "shbn.md",
    language: [
      { name: "Astro", icon: Astro },
      { name: "React", icon: React },
      { name: "NodeJS", icon: Nodedotjs },
      { name: "TypeScript", icon: Typescript },
    ],
    license: "MIT License",
    status: "on-going",
    createdAt: "2026-11-29",
    actions: [
      {
        label: "範例網站",
        href: "https://sh-blog-next.vercel.app",
        variant: "default",
        target: "_blank",
      },
      {
        label: "原始碼",
        href: "https://github.com/510208/sh-blog-next",
        variant: "outline",
        target: "_blank",
      },
      {
        label: "我的部落格",
        href: "https://blog.samhacker.xyz",
        variant: "outline",
        target: "_blank",
      },
      {
        label: "Astro主題列表",
        href: "https://astro.build/themes/details/shblog-next/",
        variant: "outline",
        target: "_blank",
      },
    ],
  },
  // 數創社網
  {
    type: "internal",
    slug: "ddc-website",
    name: "中一中數位創作研習社社網",
    description:
      "一個作業系統風格的網站，專為一中數創打造，由SamHacker主刀設計並與野蘑菇聯手繪圖，是台灣學生社團少有的佳作！",
    html_url: "https://github.com/tcfsh-ddc/tcfsh-ddc.github.io",
    opengraphImageUrl:
      "https://repository-images.githubusercontent.com/1423993622/c2ec7c09-ab96-448f-b903-df396f3d1344",
    images: [
      {
        src: DdcCover,
        alt: "數創社網發布的主視覺設計",
      },
      {
        src: DdcComponents,
        alt: "社網各元件拆開的介紹",
      },
      {
        src: DdcPages,
        alt: "各主要頁面一覽",
      },
      {
        src: DdcFoss,
        alt: "關於開源授權與使用許可",
      },
    ],
    content: "ddc.md",
    language: [
      { name: "Nuxt.js", icon: Nuxt },
      { name: "Vue", icon: Vuedotjs },
      { name: "GSAP", icon: Gsap },
      { name: "emFont", icon: EmFont.src },
    ],
    license: "GNU General Public License v3.0",
    status: "on-going",
    createdAt: "2026-08-18",
    actions: [
      {
        label: "立即造訪",
        href: "https://tcfsh-ddc.github.io/",
        variant: "default",
        target: "_blank",
      },
      {
        label: "原始碼",
        href: "https://github.com/tcfsh-ddc/tcfsh-ddc.github.io",
        variant: "outline",
        target: "_blank",
      },
      {
        label: "設計文件",
        href: "https://www.figma.com/community/file/1695062241410061525",
        variant: "outline",
        target: "_blank",
      },
    ],
  },
  // CFBot
  {
    type: "url",
    slug: "cfbot",
    logo: CFBotLogo,
    name: "CFBot",
    opengraphImageUrl:
      "https://repository-images.githubusercontent.com/821410004/21471c43-2afd-46f2-81cf-0f806047dfa0",
    description:
      "這是一個高度可客製化、功能強大且完整的Discord機器人，專為Minecraft社群設計，提供多種實用功能和指令。",
    html_url: "https://github.com/510208/cfbot",
    language: [{ name: "Python", icon: Python }],
    topics: ["discord-bot", "discord.py", "minecraft", "python", "open-source"],
    license: "GNU General Public License v3.0",
  },
  // Browser Homepage Next
  {
    type: "url",
    slug: "browser-homepage-next",
    name: "Browser Homepage Next",
    opengraphImageUrl:
      "https://github.com/510208/browser-homepage-next/raw/main/docs/assets/screenshot.png",
    description:
      "一個開箱即用的瀏覽器首頁，把舊版Browser Homepage的界面改的更美觀，並加入更多資訊，包含天氣、裝置狀態與各種小工具",
    html_url: "https://github.com/510208/browser-homepage-next",
    language: [
      { name: "JavaScript", icon: Javascript },
      { name: "HTML5", icon: Html5 },
      { name: "CSS3", icon: Tailwindcss },
      { name: "ViteJS", icon: Vite },
    ],
    topics: ["homepage", "customizable", "javascript", "vite", "vitejs"],
  },
  // Browser Homepage
  {
    type: "url",
    slug: "browser-homepage",
    name: "SamHacker 的瀏覽器首頁",
    opengraphImageUrl:
      "https://github.com/510208/browser-homepage/raw/main/docs/image/image.png",
    description:
      "一個簡單且高度可自訂的瀏覽器首頁，提供快速存取常用網站和搜尋引擎的功能。",
    html_url: "https://github.com/510208/browser-homepage",
    language: [
      { name: "JavaScript", icon: Javascript },
      { name: "HTML5", icon: Html5 },
      { name: "CSS3", icon: Tailwindcss },
      { name: "ViteJS", icon: Vite },
    ],
    topics: ["homepage", "customizable", "javascript", "vite", "vitejs"],
  },
  // MD5Hashing
  {
    type: "url",
    slug: "md5hashing-new",
    name: "MD5Hashing (重製版)",
    opengraphImageUrl:
      "https://opengraph.githubassets.com/b676db6baf586e2c3cdee86d071b1f0c641d532001434097a766ebf0f8f4fffb/510208/MD5Hashing-NEW",
    description: "MD5Hashing的最新版介面，用簡單的UI擄獲许多使用者愛用的心",
    html_url: "https://github.com/510208/MD5Hashing-NEW",
    language: [{ name: "VisualBasic", icon: Visualbasic }],
    topics: [
      "binary",
      "done",
      "free",
      "github-pages",
      "lite",
      "md5",
      "md5-checksum",
      "md5-hash",
      "md5hashing",
      "open-source",
      "vb-net",
    ],
    license: "GNU General Public License v3.0",
    status: "completed",
  },
  // Personal Website Route
  {
    type: "url",
    slug: "personal-website-route",
    name: "Personal Website Route",
    opengraphImageUrl:
      "https://opengraph.githubassets.com/0892a5b7ab69393d94ced284a9e6dc7a8aec9d27b60033113ba1adc793708d3d/510208/personal-website-route",
    description:
      "本專案以 Cloudflare Workers 實作 API 路由，支援個人資訊查詢與 WakaTime API 代理。",
    html_url: "https://github.com/510208/personal-website-route",
    language: [{ name: "JavaScript", icon: Javascript }],
    topics: [
      "api",
      "cloudflare-workers",
      "personal-website",
      "proxy",
      "route",
      "waka-time",
    ],
  },
  // Personal Website
  {
    type: "url",
    slug: "510208.github.io",
    name: "個人網站",
    opengraphImageUrl:
      "https://opengraph.githubassets.com/c2f62548e4882a751ad58198d404733856c7c00b30fdd3da94f664cba48b3263/510208/510208.github.io",
    description: "我的個人網站，展示我的專案作品集、技能和友好連結。",
    html_url: "https://github.com/510208/510208.github.io",
    language: [{ name: "React", icon: React }],
    topics: ["personal-website", "react", "samhacker", "vite", "vitejs"],
    license: "GNU General Public License v3.0",
  },
  // 諾瓦雷克斯帝國 身分證產生器
  {
    type: "url",
    slug: "id_generator",
    name: "諾瓦雷克斯帝國 身分證產生器",
    opengraphImageUrl:
      "https://github.com/510208/id_generator/raw/main/docs/assets/example_id.png",
    description:
      "一個用於生成微國家諾瓦雷克斯帝國虛構身分證的工具，支援多種格式和自訂選項。",
    html_url: "https://github.com/510208/id_generator",
    language: [{ name: "Python", icon: Python }],
    topics: ["id-generator", "微國", "yaml"],
    license: "GNU General Public License v3.0",
    status: "archived",
  },
  // MSICAO MRZ Generator
  {
    type: "url",
    slug: "msicao-mrz-gen",
    name: "MSICAO MRZ Generator",
    opengraphImageUrl:
      "https://github.com/510208/msicao-mrz-gen/raw/main/images/screenshot.png",
    description:
      "一個非常簡單土炮的 MRZ 產生器，用來產生符合「微國國際民航組織（MSICAO）」Doc 01 規定的微國護照可機讀區（MRZ）格式。並獲得MSICAO官方認可。",
    html_url: "https://github.com/510208/msicao-mrz-gen",
    language: [
      { name: "HTML5", icon: Html5 },
      { name: "CSS3", icon: Css },
      { name: "JavaScript", icon: Javascript },
    ],
    topics: ["mrz", "微國", "微國護照", "護照"],
    license: "GNU General Public License v3.0",
    status: "completed",
  },
  // CAPTool
  {
    type: "url",
    slug: "cap-tool",
    name: "CAPTool",
    opengraphImageUrl:
      "https://opengraph.githubassets.com/c7b6c01fb747e6086940b9d425f373caab57803769c569c6869ab25874280802/510208/cap-tool",
    description:
      "一個用於計算國中教育會考的計算機，幫助學生快速計算分數和成績。",
    html_url: "https://github.com/510208/cap-tool",
    language: [
      { name: "NextJS", icon: Nextdotjs },
      { name: "TypeScript", icon: Typescript },
      { name: "React", icon: React },
      { name: "TailwindCSS", icon: Tailwindcss },
    ],
    topics: [
      "education",
      "exam-calculator",
      "score-calculator",
      "taiwan-cap-exam",
      "education-assessment",
    ],
    status: "completed",
  },
  // MinePlayer
  {
    type: "url",
    slug: "mineplayer",
    logo: MinePlayerLogo,
    name: "MinePlayer",
    opengraphImageUrl:
      "https://github.com/user-attachments/assets/505aa5a8-f301-4a03-8dd3-1f086dd769fe",
    description:
      "MinePlayer 是一款簡單的模組，可以提供使用者解析Minecraft玩家的資訊，例如UUID、名稱歷史等。",
    html_url: "https://github.com/510208/minePlayer",
    language: [{ name: "Python", icon: Python }],
    topics: [
      "minecraft",
      "minecraft-player",
      "minecraft-uuid",
      "uuid",
      "python-package",
    ],
    status: "completed",
    license: "GNU General Public License v3.0",
  },
  // Nether
  {
    type: "url",
    slug: "nether",
    name: "Nether",
    opengraphImageUrl:
      "https://opengraph.githubassets.com/11e1e62e396b2fa0b3cb5f006e1fda57584df261f7779515823eee1b088a2ceb/510208/nether",
    description:
      "Nether（原名 ObsidianCraftCoreBot）是一個提供給Minecraft社群使用的Discord機器人。目前已經由CFBot取代並終止開發",
    html_url: "https://github.com/510208/nether",
    language: [{ name: "Python", icon: Python }],
    topics: [
      "minecraft",
      "minecraft-player",
      "minecraft-uuid",
      "uuid",
      "python-package",
    ],
    status: "eol",
    license: "GNU General Public License v3.0",
  },
  // mpTranslate
  {
    type: "url",
    slug: "mptranslate",
    name: "mpTranslate",
    opengraphImageUrl:
      "https://opengraph.githubassets.com/45f28e8fbe0ad3e6181a84f3313e0ba3c9402ed2980cdc30d48f948f0453af7e/510208/mpTranslate",
    description:
      "mpTranslate 是一個用於翻譯 Minecraft 語言檔案的工具，支援多種語言和格式。",
    html_url: "https://github.com/510208/mpTranslate",
    language: [{ name: "Python", icon: Python }],
    topics: [
      "minecraft",
      "minecraft-translation",
      "minecraft-language-file",
      "script",
    ],
    status: "paused",
  },
  // SamHacker's Command GUI
  {
    type: "url",
    slug: "samhacker-s-command-gui",
    name: "SamHacker's Command GUI",
    opengraphImageUrl:
      "https://cdn-alt.modrinth.com/data/EiO1CcZN/images/2d154226fe25c33ab0556035cffc280c1a8c5869.png",
    description:
      "這是一款參考Forge平台的WorldHandler模組設計的Minecraft指令GUI版的輔助模組。它為有權限的玩家提供了一個方便的GUI介面來快速執行各種指令。",
    html_url: "https://github.com/510208/SamHacker-s-Command-GUI",
    language: [{ name: "MCreator", icon: SiMcreator }],
    topics: [
      "minecraft",
      "minecraft-mod",
      "mod",
      "forge",
      "command-gui",
      "mcreator",
    ],
    status: "paused",
  },
  // SafeCheck
  {
    type: "url",
    slug: "safecheck",
    name: "SafeCheck",
    opengraphImageUrl: "/assets/projects_og/safecheck.webp",
    description:
      "這是一款外連網址通知工具，它會自動將網站中的外部連結標記並在使用者點擊時發出通知，以提高網站的安全性和用戶體驗。",
    html_url: "https://github.com/510208/SafeCheck",
    language: [
      { name: "HTML5", icon: Html5 },
      { name: "CSS3", icon: Css },
      { name: "JavaScript", icon: Javascript },
      { name: "jQuery", icon: Jquery },
    ],
    topics: ["external-link", "notification"],
    status: "archived",
    license: "GNU General Public License v3.0",
  },
  // SafeCheck WP
  {
    type: "url",
    slug: "safecheck-wp",
    name: "SafeCheck WP",
    opengraphImageUrl:
      "https://ps.w.org/external-link-modifier-easy/assets/banner-1544x500.png?rev=2989080",
    description:
      "這是SafeCheck的WordPress外掛版本，但使用者需要額外部署SafeCheck來實現完整功能。目前已封存並終止開發。",
    html_url: "https://github.com/510208/SafeCheck-WP",
    language: [{ name: "PHP", icon: Php }],
    topics: ["wordpress", "plugin", "external-link", "notification"],
    status: "archived",
    license: "GNU General Public License v3.0",
  },
  // Custom New Tab
  {
    type: "url",
    slug: "custom-new-tab",
    name: "custom new tab",
    opengraphImageUrl:
      "https://samhacker.xyz/_astro/samhacker_custom-browser-homepage_1.CNqCZQbq_ZTo6pg.webp",
    description:
      "一個使用純HTML、CSS和JavaScript製作的自訂瀏覽器新分頁，目前已由「SamHacker 的瀏覽器首頁」取代並終止開發。",
    html_url: "https://github.com/510208/custom-new-tab",
    language: [
      { name: "HTML5", icon: Html5 },
      { name: "CSS3", icon: Css },
      { name: "JavaScript", icon: Javascript },
    ],
    topics: ["browser", "new-tab", "extension", "customization"],
    status: "archived",
    license: "GNU General Public License v3.0",
  },
  // sRickroll
  {
    type: "url",
    slug: "srickroll",
    name: "sRickroll",
    opengraphImageUrl: "/assets/projects_og/srickroll.webp",
    description: "訪客只要到了你的網站，就會直接被瑞克搖！",
    html_url: "https://github.com/510208/sRickroll",
    language: [
      { name: "JavaScript", icon: Javascript },
      { name: "jQuery", icon: Jquery },
    ],
    topics: ["rickroll", "prank", "javascript", "jquery"],
    status: "archived",
    license: "GNU General Public License v3.0",
  },
  // Ooen Col Select
  {
    type: "url",
    slug: "ooencolselect",
    name: "Ooen Col Select",
    opengraphImageUrl:
      "https://github.com/510208/OoenColSelect/raw/master/OoenColSelect-logo/default.png",
    description:
      "一個用於選擇顏色的簡單工具，支援多種顏色格式和自訂選項，目前已封存並終止開發。",
    html_url: "https://github.com/510208/OoenColSelect",
    language: [{ name: "Visual Basic", icon: Visualbasic.src }],
    topics: ["color-picker", "visual-basic", "vb6", "vb.net"],
    status: "archived",
    license: "GNU General Public License v3.0",
  },
  // Random Num Selector
  {
    type: "url",
    slug: "random-num",
    name: "隨機選號器",
    opengraphImageUrl: "/assets/projects_og/pgbnumselector.webp",
    description:
      "這是一個簡單的工具，可以幫助使用者從指定範圍內隨機選取數字，適用於各種場合，如抽獎、遊戲等。",
    html_url: "https://github.com/510208/random-num",
    language: [
      { name: "HTML5", icon: Html5 },
      { name: "CSS3", icon: Css },
      { name: "JavaScript", icon: Javascript },
      { name: "jQuery", icon: Jquery },
    ],
    topics: ["random-number-selector", "javascript", "jquery"],
    status: "completed",
    license: "GNU General Public License v3.0",
  },
  // Random Password Generator
  {
    type: "url",
    slug: "pwd-generator",
    name: "隨機密碼產生器",
    opengraphImageUrl: "/assets/projects_og/pgbpasswordgen.webp",
    description:
      "這是一個簡單的工具，可以幫助使用者生成隨機密碼，支援多種選項和自訂設定，以提高密碼的安全性。",
    html_url: "https://github.com/510208/pwd-generator",
    language: [
      { name: "HTML5", icon: Html5 },
      { name: "CSS3", icon: Css },
      { name: "JavaScript", icon: Javascript },
      { name: "jQuery", icon: Jquery },
    ],
    topics: ["random-password-generator", "javascript", "jquery"],
    status: "completed",
    license: "GNU General Public License v3.0",
  },
  // 2048
  {
    type: "url",
    slug: "2048-python",
    name: "2048",
    opengraphImageUrl:
      "https://opengraph.githubassets.com/1cf95a6c3b020af119c7f5e5aa41ec0e5a806261ec567ff51adb1125609ee402/510208/2048-python",
    description:
      "這是一個使用pygame編寫的2048遊戲，讓玩家可以在終端機或視窗中體驗這款經典遊戲。",
    html_url: "https://github.com/510208/2048-python",
    language: [{ name: "Python", icon: Python }],
    topics: ["2048", "game", "pygame", "python"],
    status: "completed",
    license: "GNU Affero General Public License v3.0",
  },
];
