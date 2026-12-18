SHBlog Next，簡稱SHBN，是我用Astro手搓出的一款單人技術部落格框架。

> - MDX Content Support: Write articles using Markdown and embed React components for a rich interactive experience.
> - Type-Safe Content: Zod schema validation ensures content integrity and performs compile-time error checking.
> - Responsive Design: Adopts an action-first strategy and uses Tailwind CSS tools.
> - SEO Optimization: Full support for meta tags, Open Graph, and Twitter Cards.
> - RSS Feed Generation: Automatically generates RSS feeds for blog subscribers.
> - Component Architecture: Reusable UI components built using shadcn/ui basic elements.
> - Preset Dark Theme: A sophisticated dark color scheme with a glass warp effect.
> - Frontmatter CMS Support: This theme supports Frontmatter CMS, an open-source headless CMS that runs in Visual Studio Code.
> - Fully Customizable Design: This blog relies on Tailwind CSS, so you can change all theme colors; of course, the preset colors are also perfectly adequate.
> - Chinese Language Support: This theme is one of the few on Astro specifically designed for Chinese users (Traditional Chinese is the default). With it, you'll no longer need to manually translate the entire website! i18n support may be added in the future.
>
> Astro官網上的介紹，當然，我寫的

## 妳想不開幹嘛

痾對，我的確滿想不開的。會接觸到Astro得多虧我那寫網站的朋友[Zhenyuan](https://zhenyuan.dev)，他之前跟我介紹到這款框架，然後一看我就愛上了。

既然都學到了一個新框架，基本上以我的習性不寫個專案我是不可能會接受的，正巧之前用WP架的部落格剛好掛了（畢竟免費伺服器這核理），於是就想說乾脆自己寫一個好像也不難，然後這個專案就出現了。

## 外觀與設計

我也不知道這個網站到底有什麼設計風格，畢竟我那時候設計的時候就是拿別人的網站各種抄抄樂然後就設計出這玩意了。

剛問了AI一下，結果它也在鬼扯，我就不貼上來當笑話了XDD

不過畢竟是我第一次認真用Figma手拉的網站，所以能做出這樣的設計我個人對自己的本事感到十分甚至九分的滿意，看久了會越看越喜歡ww

## 邏輯開發與開發者體驗

其實這個框架很大一部分受到[Fuwari](https://astro.build/themes/details/fuwari/)的啟發，當然我是說邏輯與開發者體驗的部分，明眼人一看就知道這玩意跟Fuwari的設計不能說完全一樣那也是差了十萬八千里八竿子打不著了。

它支援Frontmatter CMS、擁有一套「我自己融合了Discord、GitHub Markdown與一些自己習慣的寫法所整合出來的」Markdown解析引擎，同時有內建的靜態站內搜尋、也更新了一個全新的Series（系列）功能可以把一個系列的文章全整合在裡面~~[非常感謝毛哥EM](https://emtech.cc/course/)~~

另外我也為各位寫文方便著想，做了一整套的UI組件，詳情可以[看Demo站的介紹](https://sh-blog-next.vercel.app/blog/built-in-components/)

其他一些特別的功能歡迎大家前去體驗！

## 實例

~~為了確保你們知道這玩意是有人用的不是我在自嗨所以特別放了這段~~

- [範例網站](https://sh-blog-next.vercel.app/)：身為一個部落格框架有自己的範例網站很正常吧，~~絕對不會說是Astro上架需要這玩意才弄的~~
- [Zhenyuan Dev](https://zhenyuan.dev)：對就是那位推我入坑的老兄，他也用著我的框架ww
- [Yorikiri](https://willy532845.github.io/yorikiri-blog/)：也是我朋友，不久前說想自己架部落格我就把這玩意推給他了，不過我可能得稍微教他用一下
- [G4b0_docs](https://g4b0.pages.dev/)：不久前突然發現的，沒想到我不講也有人會用到這款框架，他是第一個陌生人來用我的框架，真的有點訝異ww
