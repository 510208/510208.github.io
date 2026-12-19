SHBlog Next, or SHBN for short, is a solo-developed technical blogging framework I built from scratch using Astro.

> - **MDX Content Support:** Write articles using Markdown and embed React components for a richer, more interactive experience.
> - **Type-Safe Content:** Zod schema validation ensures content integrity and catches errors during the build process.
> - **Responsive Design:** Adopts an action-first approach and leverages Tailwind CSS utilities.
> - **SEO Optimization:** Full support for meta tags, Open Graph, and Twitter Cards.
> - **RSS Feed Generation:** Automatically generates RSS feeds for blog subscribers.
> - **Component Architecture:** Reusable UI components built on top of shadcn/ui primitives.
> - **Preset Dark Theme:** A sophisticated dark color scheme with a glassmorphism effect.
> - **Frontmatter CMS Support:** Compatible with Frontmatter CMS, an open-source headless CMS that runs directly in Visual Studio Code.
> - **Fully Customizable Design:** Built with Tailwind CSS, allowing you to customize all theme colors. Of course, the default color palette is already pretty damn good.
> - **Chinese Language Support:** One of the few Astro themes specifically designed with Chinese-speaking users in mind (Traditional Chinese is the default). No more manually translating the entire website! i18n support may be added in the future.
>
> That's the description on the official Astro website. And yes, I wrote it myself.

## Why the Hell Did You Think This Was a Good Idea?

Well, yeah, I guess I really wasn't thinking straight.

I actually owe my introduction to Astro to my web-developer friend [Zhenyuan](https://zhenyuan.dev). He introduced me to this framework a while back, and I fell in love with it pretty much at first sight.

And well, knowing me, there's absolutely no way I'd learn a new framework without building an actual project with it. As luck would have it, my old WordPress blog had just gone down (well, that's what you get with free hosting, I guess), so I figured making my own blogging framework couldn't possibly be that hard.

And that's how this project came to exist.

## Appearance & Design

Honestly, I have no idea what design style this website even falls under. Back when I was designing it, I basically just went around borrowing ideas from other people's websites left and right, and somehow ended up with this thing.

I actually asked AI about it just now, but it was talking absolute nonsense too, so I'll spare you the comedy show XDD

Still, this was the first website I seriously designed from scratch in Figma, so I'm pretty damn proud of what I managed to pull off. I mean, I'm at least nine-tenths satisfied with my own abilities here. The more I look at it, the more I like it ww

## Logic, Development & Developer Experience

A pretty big part of this framework was inspired by [Fuwari](https://astro.build/themes/details/fuwari/). To be clear, I'm talking about its underlying logic and developer experience. As for the visual design, anyone with eyes can tell that these two are about as similar as... well, they're not. They're worlds apart.

SHBlog Next supports Frontmatter CMS and comes with a custom Markdown parser that combines my own preferred syntax with elements from Discord and GitHub Markdown.

It also features built-in static site search, along with a completely revamped Series feature that lets you group and organize articles into collections.

~~[Huge thanks to Mao-ge (毛哥) from EM](https://emtech.cc/course/)~~

I also put together a whole set of built-in UI components to make writing articles a lot more convenient. You can [check out the component showcase on the demo site](https://sh-blog-next.vercel.app/blog/built-in-components/).

There are plenty of other features waiting for you to explore, so feel free to give it a try!

## Live Instances

~~Just putting this section here to prove that actual people are using this thing and I'm not just hyping myself up.~~

- **[Demo Site](https://sh-blog-next.vercel.app/):** A blogging framework having its own demo site is perfectly normal, right? ~~Let's just not mention that Astro requires one when submitting a theme.~~
- **[Zhenyuan Dev](https://zhenyuan.dev):** Yep, that same guy who got me into Astro. He's using my framework too ww
- **[Yorikiri](https://willy532845.github.io/yorikiri-blog/):** Another friend of mine. He mentioned wanting to host his own blog not too long ago, so I recommended this framework to him. Though I might need to give him a little tutorial on how to use it.
- **[G4b0_docs](https://g4b0.pages.dev/):** I randomly stumbled upon this one not too long ago. I honestly didn't expect anyone to pick up this framework without me telling them about it. This is the first time a complete stranger has used something I made, and I was genuinely surprised ww
