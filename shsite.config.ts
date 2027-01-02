import type { ShsiteConfig } from "@/types/shsite.config";
import {
  Info,
  Newspaper,
  Handshake,
  FolderDot,
  LaptopMinimal,
  Gauge,
  MapPin,
  Star,
} from "lucide-react";
import {
  Astro,
  Anaconda,
  Archlinux,
  C,
  Cloudflare,
  Cloudflarepages,
  Cloudflareworkers,
  Cplusplus,
  Css,
  Curseforge,
  Docker,
  Dotnet,
  Fedora,
  Figma,
  Git,
  Gsap,
  Html5,
  Javascript,
  Krita,
  Linux,
  Nodedotjs,
  Nuxt,
  Php,
  Python,
  React,
  Rust,
  Spigotmc,
  Tailwindcss,
  Tauri,
  Typescript,
  Unity,
  Vite,
  Vscodium,
  Vuedotjs,
  Bento,
  Discord,
  Github,
  Gravatar,
  Instagram,
  Pypi,
  Reddit,
  Threads,
  Wakatime,
  X,
  Youtube,
} from "simple-icons-astro";

import apcsLogo from "@/assets/pages/home/rewards/apcs.webp";
import gameTcLogo from "@/assets/pages/home/rewards/game-tc.webp";
import gceLogo from "@/assets/pages/home/rewards/gemini-certified-educator.webp";

import minecraftCover from "@/assets/pages/about/games/minecraft_cover.png";
import endfieldCover from "@/assets/pages/about/games/endfield_cover.png";
import phigrosCover from "@/assets/pages/about/games/phigros_cover.png";
import pjskCover from "@/assets/pages/about/games/pjsk_cover.png";
import maimaiCover from "@/assets/pages/about/games/maimaidx_cover.png";
import vscodeCover from "@/assets/pages/about/games/vscode_cover.png";

import mouseThumbnail from "@/assets/pages/equipments/peripheral/logitech_g_pro_wireless.webp";
import keyboardThumbnail from "@/assets/pages/equipments/peripheral/logitech_k380.webp";
import headsetThumbnail from "@/assets/pages/equipments/peripheral/redmi_buds_6_lite.webp";
import keyboardThumbnail2 from "@/assets/pages/equipments/peripheral/logitech_g512.webp";

import neovimThumbnail from "@/assets/pages/equipments/software/neovim.webp";
import vscodeThumbnail from "@/assets/pages/equipments/software/vscode.webp";
import copilotThumbnail from "@/assets/pages/equipments/software/copilot.webp";
import discordThumbnail from "@/assets/pages/equipments/software/discord.webp";
import figmaThumbnail from "@/assets/pages/equipments/software/figma.webp";
import githubThumbnail from "@/assets/pages/equipments/software/github.webp";
import minecraftThumbnail from "@/assets/pages/equipments/software/minecraft.webp";
import pycharmThumbnail from "@/assets/pages/equipments/software/pycharm.webp";
import webstormThumbnail from "@/assets/pages/equipments/software/webstorm.webp";
import thunderClientThumbnail from "@/assets/pages/equipments/software/thunder_client.webp";
import lighttpThumbnail from "@/assets/pages/equipments/software/lighttp.webp";
import wordThumbnail from "@/assets/pages/equipments/software/word.webp";

const config: ShsiteConfig = {
  home: {
    skillColumns: [
      [
        { name: "VSCodium", icon: Vscodium, color: "#4cb7f9", categories: [] },
        { name: "Krita", icon: Krita, color: "#3BABFF", categories: [] },
        { name: "Anaconda", icon: Anaconda, color: "#44A833", categories: [] },
        {
          name: "Docker",
          icon: Docker,
          color: "#2496ED",
          categories: ["backend"],
        },
        {
          name: "Vue.js",
          icon: Vuedotjs,
          color: "#4FC08D",
          categories: ["frontend", "desktop", "mobile"],
        },
        { name: "Linux", icon: Linux, color: "#FCC624", categories: [] },
        { name: "Fedora", icon: Fedora, color: "#69a8f7", categories: [] },
        {
          name: "Tauri",
          icon: Tauri,
          color: "#24C8D8",
          categories: ["desktop", "mobile"],
        },
      ],
      [
        { name: "Figma", icon: Figma, color: "#F24E1E", categories: [] },
        { name: "Git", icon: Git, color: "#F05032", categories: [] },
        { name: "GitHub", icon: Github, color: "#b3a5ff", categories: [] },
        {
          name: "GSAP",
          icon: Gsap,
          color: "#0AE448",
          categories: ["frontend"],
        },
        { name: "HTML5", icon: Html5, color: "#E34F26", categories: [] },
        {
          name: "JavaScript",
          icon: Javascript,
          color: "#F7DF1E",
          categories: [],
        },
        {
          name: "Node.js",
          icon: Nodedotjs,
          color: "#5FA04E",
          categories: ["backend"],
        },
        {
          name: "TypeScript",
          icon: Typescript,
          color: "#3178C6",
          categories: ["frontend", "desktop", "mobile"],
        },
      ],
      [
        {
          name: ".NET",
          icon: Dotnet,
          color: "#ac92ff",
          categories: ["desktop"],
        },
        {
          name: "Arch Linux",
          icon: Archlinux,
          color: "#1793D1",
          categories: [],
        },
        {
          name: "Astro",
          icon: Astro,
          color: "#BC52EE",
          categories: ["frontend"],
        },
        { name: "C", icon: C, color: "#88bfff", categories: [] },
        {
          name: "C++",
          icon: Cplusplus,
          color: "#5aaaff",
          categories: ["desktop"],
        },
        {
          name: "Cloudflare",
          icon: Cloudflare,
          color: "#F38020",
          categories: [],
        },
        {
          name: "Cloudflare Pages",
          icon: Cloudflarepages,
          color: "#ffae52",
          categories: [],
        },
        {
          name: "Rust",
          icon: Rust,
          color: "#f58b54",
          categories: ["backend", "desktop", "mobile"],
        },
      ],
      [
        {
          name: "Cloudflare Workers",
          icon: Cloudflareworkers,
          color: "#F38020",
          categories: ["backend"],
        },
        { name: "CSS", icon: Css, color: "#663399", categories: [] },
        {
          name: "Python",
          icon: Python,
          color: "#3776AB",
          categories: ["backend", "desktop"],
        },
        {
          name: "React",
          icon: React,
          color: "#61DAFB",
          categories: ["frontend", "mobile"],
        },
        {
          name: "CurseForge",
          icon: Curseforge,
          color: "#F16436",
          categories: [],
        },
        { name: "SpigotMC", icon: Spigotmc, color: "#ED8106", categories: [] },
        { name: "Unity", icon: Unity, color: "#fff", categories: ["mobile"] },
        { name: "PHP", icon: Php, color: "#a2ace2", categories: ["backend"] },
        {
          name: "Nuxt",
          icon: Nuxt,
          color: "#00DC82",
          categories: ["frontend"],
        },
        {
          name: "Vite",
          icon: Vite,
          color: "#646CFF",
          categories: ["frontend"],
        },
        {
          name: "Tailwind CSS",
          icon: Tailwindcss,
          color: "#06B6D4",
          categories: ["frontend"],
        },
      ],
    ],
    excerpts: [
      {
        quote:
          "如果可以，\n我心中或許希望著仙台同學可以再次耍任性，硬是把約定往後推移吧？",
        title: "《宮城難得的主動》─SamHacker 2027跨年特別篇",
        href: "https://www.penana.com/user/234799/samhacker",
        action: "查看作品",
      },
      {
        quote:
          "既然都學到了一個新框架，基本上以我的習性不寫個專案我是不可能會接受的。",
        title: "《SHBlog Next》",
        href: "/projects/sh-blog-next",
        action: "閱讀全文",
      },
    ],
  },
  navBar: {
    links: [
      {
        title: "About",
        alt: "關於",
        href: "/about",
        icon: Info,
        description: "此頁面透過純文字方式介紹此網站與開發者之相關資訊",
      },
      {
        title: "Friends",
        alt: "朋友",
        href: "/friends",
        icon: Handshake,
        description: "此頁面提供類似於友情連結的功能，介紹我的朋友們",
      },
      {
        title: "Projects",
        alt: "專案",
        href: "/projects",
        icon: FolderDot,
        description: "此頁面以卡片形式介紹我較為重要值得推薦的一些專案",
      },
      {
        title: "Equipments",
        alt: "設備",
        href: "/equipments",
        icon: LaptopMinimal,
        description:
          "此頁面列出我目前使用的電腦與相關周邊、以及開發過程中使用的軟體等，非商業推廣",
      },
      {
        title: "Favorites",
        alt: "收藏",
        href: "/likes",
        icon: Star,
        description:
          "此頁面列出我目前使用的電腦與相關周邊、以及開發過程中使用的軟體等，非商業推廣",
      },
      {
        title: "Dashboard",
        alt: "儀表板",
        href: "/dashboard",
        icon: Gauge,
        description:
          "此頁面會動態更新，提供我的各種統計。如開發總時長、YouTube訂閱、GitHub等",
      },
      // {
      //   title: "Map",
      //   alt: "網站導覽",
      //   href: "/sitemap",
      //   icon: MapPin,
      //   description:
      //     "目前頁面。此頁面列出當前本網站所有頁面的整理，以符合a11y要求",
      // },
      // {
      //   title: "Blog",
      //   alt: "部落格",
      //   href: "https://blog.samhacker.xyz/",
      //   icon: Newspaper,
      // },
    ],
  },

  rewards: [
    {
      logo: gameTcLogo,
      title: "Scratch應用 國中程式設計 甲組",
      aka: "臺中市中小學資訊網路應用競賽",
      result: "甲等",
      year: {
        acquirement: new Date(2023, 4, 12),
      },
      organization: "臺中市政府教育局",
      link: "https://game.tc.edu.tw/application/work-appreciation/index",
      type: "competition",
    },
    {
      logo: gameTcLogo,
      title: "Scratch應用 國中創意設計 甲組",
      aka: "臺中市中小學資訊網路應用競賽",
      result: "優等",
      year: {
        acquirement: new Date(2024, 4, 12),
      },
      organization: "臺中市政府教育局",
      link: "https://game.tc.edu.tw/application/work-appreciation/index",
      type: "competition",
    },
    {
      logo: apcsLogo,
      title: "APCS",
      aka: "大學程式設計先修檢測",
      result: "概念3級分 / 實作3級分",
      year: {
        acquirement: new Date(2025, 5, 15),
      },
      organization: "國立臺灣師範大學資訊工程學系",
      link: "https://apcs.csie.ntnu.edu.tw/",
      type: "certification",
    },
    {
      logo: gceLogo,
      title: "Gemini Certified Educator",
      result: "通過",
      year: {
        acquirement: new Date(2025, 11, 7),
        expiration: new Date(2028, 11, 7),
      },
      organization: "Google for Education",
      link: "https://edu.google.accredible.com/0fe723bf-539d-42c1-b545-2150a0b7c6b9#acc.YJuCmEKe",
      type: "certification",
    },
  ],

  socialLinks: [
    {
      icon: Discord,
      title: "Discord",
      href: "https://discordapp.com/users/959977374471028779",
    },
    {
      icon: Bento,
      title: "Bento",
      href: "https://bento.me/510208",
    },
    {
      icon: Youtube,
      title: "YouTube",
      href: "https://youtube.com/@penguinbrother_xux",
    },
    {
      icon: Github,
      title: "GitHub",
      href: "https://github.com/510208",
    },
    {
      icon: Astro,
      title: "Blog",
      href: "https://samhacker.xyz",
    },
    {
      icon: Threads,
      title: "Threads",
      href: "https://www.threads.net/@samhacker.xyz",
    },
    {
      icon: Wakatime,
      title: "Wakatime",
      href: "https://wakatime.com/@SamHacker",
    },
    {
      icon: X,
      title: "X",
      href: "https://x.com/xux510208",
    },
    {
      icon: Instagram,
      title: "Instagram",
      href: "https://www.instagram.com/samhacker.xyz/",
    },
    {
      icon: Reddit,
      title: "Reddit",
      href: "https://reddit.com/u/DiligentCarpenter421",
    },
    {
      icon: Pypi,
      title: "PyPI",
      href: "https://pypi.org/user/510208/",
    },
    {
      icon: Gravatar,
      title: "Gravatar",
      href: "https://gravatar.com/samhacker0616",
    },
  ],

  game: [
    {
      name: "Minecraft",
      platform: ["電腦", "手機"],
      description:
        "麥塊，一個潛力被嚴重低估的遊戲。雖然說建築是真的很難，不過至少我還會玩紅石電路（應該玩得不差吧？）\n另外，我也很喜歡玩各種模組，像是工業模組、魔法模組之類的，學Java也有很大部分是因為想要自己寫模組來玩玩看。",
      link: "https://www.minecraft.net/",
      image: minecraftCover,
      username: "Sam510208",
    },
    {
      name: "明日方舟：終末地",
      platform: ["電腦"],
      description:
        "終末地，a.k.a.電工模擬器（X\n明日方舟我是沒玩過啦，會入坑主要只是因為小陳很可愛（被揍），放心好了我不會移情別戀的ww，害我現在養成寒假每天都要上線拉電線的習慣www",
      image: endfieldCover,
      link: "https://endfield.gryphline.com/zh-tw",
      username: "御坂糸紗奈",
    },
    {
      name: "Phigros",
      platform: ["手機"],
      description:
        "Phigros，俗稱屁股肉，是一款判定線患有嚴重過動症的音遊。重點是，完全免費啊你各位，每張譜都能享受到譜師的用（惡）心（意）。雖然我不是鴿遊，但這聽起來很不錯對吧（是在M幾點）",
      link: "https://play.google.com/store/apps/details?id=com.PigeonGames.Phigros",
      username: "SamHacker",
      image: phigrosCover,
    },
    {
      name: "世界計畫",
      platform: ["手機"],
      description:
        "世界計畫，或稱斷觸計畫（對真的會斷觸），一款咪哭只是附加的音遊。不過我其實不是很喜歡就是了，世畫的判定真的有夠機歪www，會去玩主要只是去聽歌的。順便說一下我打台服的",
      link: "https://www.tw-pjsekai.com/",
      username: "7487103114991033141（UID）",
      image: pjskCover,
    },
    {
      name: "maimai DX",
      platform: ["街機"],
      description:
        "maimai DX，通稱ARGB投幣式電競滾筒洗衣機，除了一道三十貴到靠北以外真的很讚。還是要在自己的網站上抱怨一下，雙押我恨你...淦╰（‵□′）╯\n喔對，不要問我為甚麼明明已經更新到CiRCLE了我圖還是放Prism Plus的，找不到咩你要幫我做嗎？",
      link: "https://maimai.sega.jp/",
      username: "101995462599988（好友代碼）",
      image: maimaiCover,
    },
    {
      name: "微軟大戰代碼",
      platform: ["電腦"],
      description:
        "好啦這也算遊戲對不對www，那我還是好好介紹一下：這是由微軟工作室推出的模擬類遊戲，擁有近乎無限的開放性、支援各國語言（我說程式），並且有不亞於Minecraft的龐大社群。重點是，它是免費的！（我到底在公三小）",
      link: "http://code.visualstudio.com/",
      image: vscodeCover,
    },
  ],

  equipments: [
    {
      name: "Logitech G Pro Wireless",
      description: "雖然沒在打電競，反正人家送了就用嘛awa",
      thumbnail: mouseThumbnail,
      type: "peripheral",
    },
    {
      name: "Logitech K380",
      description: "藍牙鍵盤，跟筆電內建的鍵盤換著用，筆電鍵盤才能用久一點",
      thumbnail: keyboardThumbnail,
      type: "peripheral",
    },
    {
      name: "Logitech G512",
      description:
        "有線機械鍵盤，打起來很爽，現在用來取代K380當主要鍵盤了，機械鍵盤大法好w",
      thumbnail: keyboardThumbnail2,
      type: "peripheral",
    },
    {
      name: "RedMi Buds 6 Lite",
      description: "有ANC主動降噪，又便宜，邊打Code邊聽音樂真的很爽",
      thumbnail: headsetThumbnail,
      type: "peripheral",
    },
    {
      name: "Visual Studio Code",
      description: "微軟推出的開源程式碼編輯器，擴充性與可自訂性都是數一數二的",
      thumbnail: vscodeThumbnail,
      type: "software",
    },
    {
      name: "NeoVim",
      description:
        "終端打Code的工具，雖然還在學習中，但高效與輕量是它獨一無二的優勢",
      thumbnail: neovimThumbnail,
      type: "software",
    },
    {
      name: "JetBrains PyCharm",
      description:
        "專業的Python IDE，提供強大的代碼輔助功能，但我不是很熟就是了ww",
      thumbnail: pycharmThumbnail,
      type: "software",
    },
    {
      name: "JetBrains WebStorm",
      description:
        "專業的JavaScript IDE，提供強大的代碼輔助功能，因為GitHub學生開發包有免費授權，所以用一下",
      thumbnail: webstormThumbnail,
      type: "software",
    },
    {
      name: "GitHub Copilot",
      description:
        "這個網站有一部份是它幫我的，教育版真的好棒（我有自己寫啦 (>///<) 放心）",
      thumbnail: copilotThumbnail,
      type: "software",
    },
    {
      name: "Discord",
      description: "它是開發工具...是吧...邊聊天邊打Code很正常啊（？才怪勒）",
      thumbnail: discordThumbnail,
      type: "software",
    },
    {
      name: "Figma",
      description: "做介面用的軟體，技術太爛寫不出個什麼我畫個圖做夢還不行嗎？",
      thumbnail: figmaThumbnail,
      type: "software",
    },
    {
      name: "Minecraft",
      description:
        "Minecraft不只是剪片軟體、遊戲引擎，還是建模工具。你說它是遊戲？才怪，我看你完全是不懂喔。",
      thumbnail: minecraftThumbnail,
      type: "software",
    },
    {
      name: "GitHub",
      description:
        "全球最大交友社...不對，是全球最大開源社區（不過說是交友平台也不是不行就是了）",
      thumbnail: githubThumbnail,
      type: "software",
    },
    {
      name: "ThunderClient",
      description:
        "集成在VSCode中的API測試工具，雖然Postman更好用，但我懶得開Postman了有夠麻煩",
      thumbnail: thunderClientThumbnail,
      type: "software",
    },
    {
      name: "LigHTTP",
      description:
        "由我自行開發的HTTP請求客戶端，使用Rust編寫，支援HTTP/1.1與HTTP/2協議，用來取代繁雜的Postman。",
      thumbnail: lighttpThumbnail,
      type: "software",
    },
    {
      name: "Word",
      description:
        "據老外說是比VSCode還好的編輯器，還搭載人肉ESLint（？）有人試過嗎？",
      thumbnail: wordThumbnail,
      type: "software",
    },
  ],
};

export default config;
