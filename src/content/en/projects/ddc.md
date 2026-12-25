This is the official website of the TCFSH Digital Design Club. After taking over as the next club leader, I suddenly realized that our club didn't even have a website. So I figured, why not just build one myself?

## Why I Chose These Frameworks

First of all, I'm personally not a huge fan of React, so let's just put Next.js and all that stuff aside for now.

When it comes to frontend frameworks, Vue seems to be pretty much the only other major option worth considering in terms of ecosystem and available resources. Besides, I'm much more comfortable working with Vue's API (it's quite similar to Astro), so... Vue, you're the chosen one!

Technically, I could've just spun up a Vite project and started writing Vue right away. But I'd heard so many good things about Nuxt that I wanted to give it a try. Plus, customizing page transitions and stuff like that seemed easier with Nuxt's routing system, so naturally, I went with it XDD

As it turned out, I happened to be using the newer version of Nuxt, and holy crap, its TUI development server looks so damn cool www

As for animations, I went with GSAP simply because I'm used to it. Anime.js would've worked just fine too, and honestly, its official website looks even flashier (X

And yeah, that's pretty much it. Not much else to say about the frameworks.

## The Challenges of the Design Process

The biggest challenge during the design process was... the whole designing.

Yeah, seriously.

At first, I spent quite a while discussing the overall design direction with our club president, `yemogu._.810`, who is the president in our club. He wanted the website to have more interactivity, which meant the traditional design where you just keep scrolling down until you reach the bottom wasn't really what we were looking for.

Then I remembered seeing some websites that simulated entire operating systems. That seemed like a pretty cool idea. I discussed it with the club president, and he agreed, so that's what we went with.

Originally, Mogu wanted to draw the icons used throughout the website himself. However, he had way too many other commitments, so the whole thing kept getting delayed. Eventually, I had no choice but to put something together myself using Phosphor Icons and some pixel-art icon packs I found online.

The hardest window to design was probably the Music Team's window. I still haven't figured that one out even now.

I wanted to base it on the software the Music Team actually uses, but no matter how I looked at it, FL Studio just didn't seem like a good place to put a bunch of text.

So the Music Team has been left without a window this whole time. Maybe I'll give it another shot after finishing this document. We'll see.

## Window Dragging

Handling windows is obviously one of the core challenges of this website. My solution? Hand-crafting two Components...

Wait, wait, hear me out.

Vue does have some ready-made window management libraries developed by other people. However, either they wouldn't let me customize the content, or their latest commits were over three years old.

I mean, I have absolutely no idea what year this website will next be maintained either, but that doesn't exactly make me more willing to use something that looks practically abandoned.

So I decided to write my own implementation...

Well, GPT did help quite a bit, to be fair.

The API is split into two files: [`Window.vue`](https://github.com/tcfsh-ddc/tcfsh-ddc.github.io/blob/main/app/components/Window.vue) and [`WindowsContainer.vue`](https://github.com/tcfsh-ddc/tcfsh-ddc.github.io/blob/main/app/components/WindowsContainer.vue).

The former represents an individual window, while the latter acts as the window container. In other words, you put your windows inside `WindowsContainer`.

The API structure was inspired by the ContextMenu component pattern from shadcn.

## A Little Teasing for Mogu

Mogu, Mogu www

Originally, Mogu wanted to create some ridiculously fancy loading animation for the website. And then I immediately shot that idea down...

I mean, are you seriously suggesting that we load GSAP just to play a loading animation?~~What's even the point of that? Is it really worth it just to look pretty?~~

So instead, I asked him to draw a GIF, then wrote a Nuxt plugin to embed that GIF directly into the HTML file as Base64.

This way, we could improve the FCP (First Contentful Paint) performance, since the browser can load and display the GIF as soon as `index.html` is downloaded, without having to fetch any additional resources.

And just so you know, even with the Base64 data embedded directly into the HTML, the entire index file is still under 100 KB. I'm pretty damn stingy when it comes to file sizes XDD

Another thing worth mentioning: we once had an event where we got to interact with members from other clubs. After coming back, Mogu wanted me to add a friend-club links section to our website.

Well, I did add it. But it turns out barely any other clubs actually have websites we can exchange links with QAQ

So now we've got this feature that's basically useless, but also too much of a shame to remove. What a perfectly pointless addition.

And for anyone wondering, Ye Mogu's romanized username is `yemogu._.810`.
