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
import coverLinkClick from "@/assets/pages/likes/books/link-click.webp"; // 時光代理人

import song01 from "@/assets/pages/likes/audio/song-01.webp";
import song02 from "@/assets/pages/likes/audio/song-02.webp";
import song03 from "@/assets/pages/likes/audio/song-03.webp";
import song04 from "@/assets/pages/likes/audio/song-04.webp";
import song05 from "@/assets/pages/likes/audio/song-05.webp";
import song06 from "@/assets/pages/likes/audio/song-06.webp";
import song07 from "@/assets/pages/likes/audio/song-07.webp";
import song08 from "@/assets/pages/likes/audio/song-08.webp";
import song09 from "@/assets/pages/likes/audio/song-09.webp";
import song10 from "@/assets/pages/likes/audio/song-10.webp";
import song11 from "@/assets/pages/likes/audio/song-11.webp";
import song12 from "@/assets/pages/likes/audio/song-12.webp";
import song13 from "@/assets/pages/likes/audio/song-13.webp";
import song14 from "@/assets/pages/likes/audio/song-14.webp";
import song15 from "@/assets/pages/likes/audio/song-15.webp";
import song16 from "@/assets/pages/likes/audio/song-16.webp";
import song17 from "@/assets/pages/likes/audio/song-17.webp";
import song18 from "@/assets/pages/likes/audio/song-18.webp";
import song19 from "@/assets/pages/likes/audio/song-19.webp";
import song20 from "@/assets/pages/likes/audio/song-20.webp";
import music01 from "@/assets/pages/likes/audio/music-01.webp";
import music02 from "@/assets/pages/likes/audio/music-02.webp";
import music03 from "@/assets/pages/likes/audio/music-03.webp";
import music04 from "@/assets/pages/likes/audio/music-04.webp";
import music05 from "@/assets/pages/likes/audio/music-05.webp";
import music06 from "@/assets/pages/likes/audio/music-06.webp";
import music07 from "@/assets/pages/likes/audio/music-07.webp";
import music08 from "@/assets/pages/likes/audio/music-08.webp";
import music09 from "@/assets/pages/likes/audio/music-09.webp";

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
          quote: "我·一·定·要·殺·了·你·哦",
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
          quote: "仙台家樓下的五金行老闆怕不是已經開上籃寶堅尼了",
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
          rating: 3.9,
          quote: "大楓樹根本是奇葩技能博覽會吧 by.NWO官方",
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
          rating: 3.9,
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
          quote: "我可不是壞史萊姆喲",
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
          rating: 4.9,
          quote: "「我……愛上妳了」「等等！說好的做朋友呢」",
          thoughts:
            "小說的部分作者感覺很擅長埋伏筆，值得我多嗑一點來學習ww\n浴黃大帝甘織玲奈子你哪裡像是陰角了......我不管反正我要叫它「我與班上第一第二第三第四可愛的女生成為朋友」。什麼你說浴黃大帝哪來嗎？啊小說版一集至少洗一次澡你就說是不是浴黃大帝吧XDD",
          spineColor: "#ef7d9f",
        },
        {
          slug: "kamihina-botan",
          title: "上伊那牡丹，醉姿如百合",
          creators: "塀",
          cover: coverKamiinaBotan,
          tags: ["日常", "美食", "百合"],
          rating: 5.0,
          quote: "我想要舍監的舌頭",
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
          rating: 4.2,
          thoughts: "好甜好甜好甜好甜咕嚕嚕......",
          spineColor: "#4e7d82",
        },
        {
          slug: "painoko",
          title: "學姊是男孩",
          creators: "pom",
          cover: coverPainoko,
          tags: ["校園", "裏百合", "BL", "偽娘"],
          rating: 4.6,
          quote: "這樣我就可以同時享受男生的學姊跟女生的學姊了對吧",
          thoughts:
            "拜託不要刀真琴......\n這部是在YT Shorts上滑到的，不得不說這種題材我還是第一次看到，而且還挺不賴的www",
          spineColor: "#ccc4a9",
        },
        {
          slug: "ameku-takao",
          title: "天久鷹央的推理病歷表",
          creators: "知念實希人",
          cover: coverTakao,
          tags: ["懸疑", "推理", "驚悚"],
          rating: 3.4,
          quote: "你的（病症）——由我來診斷。",
          thoughts:
            "事件的部分寫的不錯、尤其是跟醫學知識結合，可以看得出作者身為醫師的專業，但反而情節比較沒有辦法讓我想很久。不過總體而言是部不錯的作品......然後鷹央好可愛w",
          spineColor: "#ccc4a9",
        },
        {
          slug: "girumasu",
          title: "雖然是公會的櫃檯小姐，但因為不想加班所以打算獨自討伐迷宮頭目",
          creators: "香坂マト/ Gaou",
          cover: coverGirumasu,
          tags: ["搞笑", "異世界", "戰鬥"],
          rating: 3.0,
          thoughts:
            "普通，就是看個爽而已，然後就是因為這部名字太長才讓我這個頁面不在書底下顯示名稱，真是謝謝喔",
          spineColor: "#ccc4a9",
        },
        {
          slug: "link-click",
          title: "時光代理人",
          creators: "瀾映畫",
          cover: coverLinkClick,
          tags: ["異能", "推理", "戰鬥"],
          rating: 4.8,
          thoughts:
            "跨時間點的題材本來就不好寫，還得確保事件不會卡到，製作單位真的好強Orz。內容很精彩，九彎十八拐還可能只是表象；對人性的描寫也是極為深入，把人性的善良與醜惡在動畫中表現的淋漓盡致。",
          spineColor: "#ccc4a9",
        },
      ],
    },
  ],
  audioSections: [
    {
      title: "歌曲",
      englishTitle: "Songs",
      items: [
        {
          title: "向東",
          artist: "洛天依",
          cover: song01,
          category: "Vocaloid",
          href: "",
        },
        {
          title: "達拉崩吧",
          artist: "洛天依 / 言和",
          cover: song02,
          category: "Vocaloid",
          href: "",
        },
        { title: "自渡", artist: "周深", cover: song03, href: "" },
        { title: "千萬次想像", artist: "江南", cover: song04, href: "" },
        { title: "半生雪", artist: "是七叔呢", cover: song05, href: "" },
        { title: "無忘", artist: "周深", cover: song06, href: "" },
        { title: "皇帝不容易", artist: "周深", cover: song07, href: "" },
        {
          title: "海闊天空",
          artist: "Beyond",
          album: "海闊天空",
          cover: song08,
          href: "",
        },
        {
          title: "光輝歲月",
          artist: "Beyond",
          album: "命運派對",
          cover: song09,
          href: "",
        },
        { title: "父親", artist: "筷子兄弟", cover: song10, href: "" },
        { title: "起風了", artist: "買辣椒也用券", cover: song11, href: "" },
        {
          title: "小さな恋のうた",
          artist: "高木さん",
          cover: song12,
          href: "",
        },
        { title: "沉默是金", artist: "張國榮", cover: song13, href: "" },
        { title: "用心良苦", artist: "張宇", cover: song14, href: "" },
        {
          title: "Tell Your World",
          artist: "livetune feat. 初音未來",
          cover: song15,
          category: "Vocaloid",
          href: "",
        },
        { title: "孤勇者", artist: "陳奕迅", cover: song16, href: "" },
        { title: "默", artist: "那英", cover: song17, href: "" },
        {
          title: "愛的可能",
          artist: "葉蒨文",
          album: "Inside Out",
          cover: song18,
          href: "",
        },
        { title: "明天會更好", artist: "群星", cover: song19, href: "" },
        {
          title: "人是貓",
          artist: "張卡斯（洛天依）",
          cover: song20,
          category: "Vocaloid",
          href: "",
        },
      ],
    },
    {
      title: "音樂",
      englishTitle: "Music",
      items: [
        { title: "風嶼", artist: "閆東煒", cover: music01, href: "" },
        { title: "螢火蟲之怨", artist: "閆東煒", cover: music01, href: "" },
        { title: "光（Hikari）", artist: "姜米條", cover: music02, href: "" },
        {
          title: "Leave All Behind",
          artist: "rider",
          cover: music03,
          href: "",
        },
        {
          title: "Spasmodic（痙攣）",
          artist: "姜米條☆颶風~♫元力上人♫",
          cover: music04,
          href: "",
        },
        {
          title: "PANDORA PARADOXXX",
          artist: "Sakuzyo",
          cover: music05,
          href: "",
        },
        { title: "系ぎて", artist: "rintaro soma", cover: music06, href: "" },
        {
          title: "Ποσειδών",
          artist: "1112 vs. Star*",
          cover: music07,
          href: "",
        },
        {
          title: "What do you want more than a happy ending?",
          artist: "Apo11o『HALO』program ft. 安月名莉子×大瀨良あい",
          cover: music08,
          href: "",
        },
        { title: "MOBILYS", artist: "Dachs", cover: music09, href: "" },
      ],
    },
  ],
} satisfies FavoritesConfig;

export default favorites;
