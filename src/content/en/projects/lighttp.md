LigHTTP is an open-source HTTP client that aims to be a lightweight alternative to Postman, offering a simple and efficient HTTP request experience.

## Why I Made LigHTTP

Before starting LigHTTP, I had always been using Postman and Thunder Client to test my APIs. But eventually, I realized that I barely used most of their features, and both tools were getting increasingly bloated.

Postman even secretly injected its own MCP into my agent, which honestly felt pretty damn intrusive. That was the point when I figured it was time to switch to something more convenient.

As for why I decided to build my own tool? Honestly, just because it sounded fun and felt kinda cool. I've always been the type of person who writes code whenever I feel like it.

## What Makes LigHTTP Special?

First of all, think of it as `curl` with a GUI. That means no pointless AI features, testing tools, or documentation generators. Sure, fewer features might sound like a downside, but it also keeps the software clean and straightforward.

On top of that, I built it with Tauri and Rust. Thanks to the compilation process, the entire application can be kept down to just a few dozen megabytes. That's what I call a painless software diet XDD

I also implemented automatic type definition generation based on JSON responses, powered by Quicktype. It currently supports Python, Rust, and TypeScript.

~~Technically, I could add support for more programming languages, but I don't need them, and it'd make this thing way too long, so I just didn't.~~

And then there's the fact that it's completely open source. I didn't even bother adding Sentry (though I might consider it later, since I'm genuinely curious whether anyone actually uses this thing XDD).

## AI-Assisted Development

If you happen to care about this sort of thing, yes, I did use Codex to help develop this project. However, the design and logical architecture were all planned by me. Codex was mainly responsible for generating code.

Also, I'm not comfortable letting AI have complete control over my projects. Every time it finishes generating code, I personally review everything to make sure it's alright before pushing anything to the repository. So you can pretty much rest assured.

## Architecture & Features

This project uses Tauri as its underlying framework, with Vue powering the frontend UI.

I honestly don't even know why I chose Tauri over Electron. Part of it was that I wanted to give it a try, and the other part... well, I guess there's something wrong with me?

So, what can it actually do?

- **Send HTTP Requests:** Well, duh. What's the point of an HTTP Client if it can't send requests?
- **Generate Type Definitions:** I've already talked about this quite a bit, so please give my hands a break.
- **Cookie Management:** Yep, this person finally decided to implement a Cookie Manager. It only took until version 0.7.0 to add such an important feature. There's really no saving her anymore.
- **Simple and Intuitive UI:** ~~At least that's what I think.~~
- **Custom Themes:** Don't you think being able to make an application's interface look consistent with the rest of your system is a truly beautiful thing? www
