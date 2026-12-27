import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const DRAW_SPEED = 700;
const PATH_OVERLAP = 0.1;

let animationMedia: gsap.MatchMedia | undefined;

gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger);

function createLogoTimeline(logo: SVGSVGElement) {
  if (logo.dataset.logoDraw === "scroll") {
    return gsap.timeline({
      scrollTrigger: {
        trigger: logo,
        start: "top 70%",
        once: true,
        markers: true,
      },
    });
  }

  return gsap.timeline();
}

function initLogoDrawAnimation() {
  const logos = gsap.utils.toArray<SVGSVGElement>(
    "svg[data-logo-draw]:not([data-logo-draw-ready])",
  );

  if (logos.length === 0) return;

  logos.forEach((logo) => {
    logo.dataset.logoDrawReady = "true";
  });

  animationMedia = gsap.matchMedia();
  animationMedia.add("(prefers-reduced-motion: no-preference)", () => {
    const timelines = logos.map((logo) => {
      const timeline = createLogoTimeline(logo);
      const paths = gsap.utils.toArray<SVGPathElement>("path", logo);

      paths.forEach((path, index) => {
        const pathLength = DrawSVGPlugin.getLength(path);
        const pathDuration = pathLength / DRAW_SPEED;

        // 每段維持等速描繪，並在上一段結束前銜接下一段。
        timeline.from(
          path,
          {
            duration: pathDuration,
            drawSVG: 0,
            ease: "none",
          },
          index === 0 ? 0 : `-=${PATH_OVERLAP}`,
        );
      });

      return timeline;
    });

    return () => {
      timelines.forEach((timeline) => timeline.revert());
    };
  });
}

function cleanupLogoDrawAnimation() {
  animationMedia?.revert();
  animationMedia = undefined;
}

initLogoDrawAnimation();
document.addEventListener("astro:page-load", initLogoDrawAnimation);
document.addEventListener("astro:before-swap", cleanupLogoDrawAnimation);
