import type { FavoritesConfig } from "@/types/shsite.favorites";

import coverShuuKura from "@/assets/pages/likes/books/shuukura.webp"; // 週次
import coverKimiZaro from "@/assets/pages/likes/books/kimizaro.webp"; // 戀愛光譜
import coverWatanare from "@/assets/pages/likes/books/watanare.webp"; // 我們不可能成為戀人！絕對不行。（※似乎可行？）
import coverBofuri from "@/assets/pages/likes/books/bofuri.webp"; // 怕痛
import coverKamiinaBotan from "@/assets/pages/likes/books/kamiinabotan.webp"; // 上伊那牡丹，醉姿如百合
import coverItem from "@/assets/pages/likes/books/item.webp"; // 某暗部的少女共棲
import coverRailgun from "@/assets/pages/likes/books/railgun.webp"; // 科學超電磁砲
import coverGijiHarem from "@/assets/pages/likes/books/giji-harem.webp"; // 模擬後宮體驗
import coverTemsura from "@/assets/pages/likes/books/temsura.webp"; // 關於我轉生變成史萊姆這檔事
import coverShioSatou from "@/assets/pages/likes/books/shiosatou.webp"; // 冷淡的佐藤同學只對我撒嬌
import coverPainoko from "@/assets/pages/likes/books/painoko.webp"; // 學姊是男孩
import coverTakao from "@/assets/pages/likes/books/ameku-takao.webp"; // 天久鷹央的推理病歷表
import coverGirumasu from "@/assets/pages/likes/books/girumasu.webp"; // 雖然是公會的櫃檯小姐，但因為不想加班所以打算獨自討伐迷宮頭目
import coverLinkClick from "@/assets/pages/likes/books/link-click.webp";

const favorites = {
  page: {
    title: "收藏",
    subtitle: "人如果沒有目標，那跟無憂無慮有什麼不一樣",
    description: "我喜歡的輕小說、漫畫與動畫作品，以及一些閱讀後的想法。",
  },
  sections: [
    {
      title: "輕小說、漫畫與動畫",
      englishTitle: "Light Novels, Manga & Anime",
      books: [
        {
          slug: "railgun",
          title: "科學超電磁砲",
          creators: "鎌池和馬 / 冬川基",
          cover: coverRailgun,
          tags: ["異能", "日常", "青春"],
          featuredTag: "我老婆（X",
          rating: 5,
          quote: "你指尖躍動的電光，是我此生不變的信仰",
          thoughts:
            "其實是因為我老妹從家裡MOD找出來我才開始看，結果因為學都的背景設定跟我自己的文章很切合所以就愛上了，神作永遠都是神作",
          spineColor: "#8f2935",
        },
        {
          slug: "item",
          title: "某暗部的少女共棲",
          creators: "鎌池和馬 / Nilitsu",
          cover: coverItem,
          tags: ["異能", "戰鬥", "少女"],
          rating: 4.5,
          thoughts: "欸等等突然發現我還沒看，麥野別轟我:(",
          spineColor: "#d8c9ab",
        },
        {
          slug: "pseudo-harem",
          title: "模擬後宮體驗",
          creators: "齊藤祐",
          cover: coverGijiHarem,
          tags: ["校園", "戀愛", "喜劇"],
          rating: 4.5,
          thoughts: "這部真的就是各種發糖，好甜好甜我是哥布單身狗看了會中毒QAQ",
          spineColor: "#5c6c73",
        },
        {
          slug: "shuukura",
          title: "我買下了與她的每週密會",
          creators: "羽田宇佐 / U35",
          cover: coverShuuKura,
          tags: ["校園", "青春", "百合"],
          rating: 4.7,
          thoughts:
            "作者不要再拖了宮城仙台快點結婚快點，然後仙台妳的理性螺絲是哪裡買的品質那麼差💀💀💀",
          spineColor: "#8892a6",
        },
        {
          slug: "bofuri",
          title: "怕痛的我，把防禦力點滿就對了",
          creators: "夕蜜柑 / 狐印",
          cover: coverBofuri,
          tags: ["奇幻", "遊戲", "喜劇"],
          rating: 4,
          thoughts:
            "總覺得到後來作者已經放開來寫各種奇怪的技能了，所以NWO這麼自由的MMO帳號哪裡開？\n高中再回去看突然發現莎莉跟梅普露你們兩個肯定是姛ww",
          spineColor: "#252832",
        },
        {
          slug: "kimi-zaro",
          title: "位於戀愛光譜極端的我們",
          creators: "長岡マキ子 / magako",
          cover: coverKimiZaro,
          tags: ["校園", "創作", "喜劇"],
          rating: 4,
          thoughts:
            "雖然風評好像不太好（可能是月愛的問題吧）不過很甜很美味ww然後漸漸就從粉變黃了，一如既往的等我朋友借我身份證",
          spineColor: "#ecdfcb",
        },
        {
          slug: "tensura",
          title: "關於我轉生變成史萊姆這檔事",
          creators: "伏瀨 / みっつばー",
          cover: coverTemsura,
          tags: ["異世界", "奇幻", "冒險"],
          rating: 4.5,
          thoughts:
            "忠誠萌王🛐如果要轉生去異世界的話我選擇坦派斯特，應該是目前最安全的地方了ww",
          spineColor: "#485963",
        },
        {
          slug: "watanare",
          title: "我們不可能成為戀人！絕對不行。（※似乎可行？）",
          creators: "三上弓怜 / 竹嶋笑空",
          cover: coverWatanare,
          tags: ["校園", "戀愛", "百合"],
          rating: 4.5,
          thoughts:
            "浴黃大帝甘織玲奈子你哪裡像是陰角了......我不管反正我要叫它「我與班上第一第二第三第四可愛的女生成為朋友」。什麼你說浴黃大帝哪來嗎？啊小說版一集至少洗一次澡你就說是不是浴黃大帝吧XDD",
          spineColor: "#ef7d9f",
        },
        {
          slug: "kamihina-botan",
          title: "上伊那牡丹，醉姿如百合",
          creators: "塀",
          cover: coverKamiinaBotan,
          tags: ["日常", "美食", "百合"],
          rating: 4,
          thoughts:
            "從沒想過粉毛萬雌王除了甘織玲奈子還有別人，牡丹快點帶著舍長來台灣結婚。喔對劇透注意這部有刀子（對郡上學姐的部分），還有史上最強（百合）戰力台灣人張景嵐w\n快點包一包來台灣結婚得了w",
          spineColor: "#8b9a75",
        },
        {
          slug: "sato-san",
          title: "冷淡的佐藤同學只對我撒嬌",
          creators: "猿渡かざみ / Aちき",
          cover: coverShioSatou,
          tags: ["校園", "戀愛", "青春"],
          rating: 4,
          thoughts: "好甜好甜好甜好甜咕嚕嚕......",
          spineColor: "#4e7d82",
        },
      ],
    },
  ],
} satisfies FavoritesConfig;

export default favorites;
