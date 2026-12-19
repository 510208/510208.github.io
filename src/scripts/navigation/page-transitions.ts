import gsap from "gsap";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const content = document.getElementById("main-content");
let leaving = false;

// 使用完整頁面導覽，保留各頁原有的載入生命週期；動畫不依賴 View Transition API。
function revealPage() {
  leaving = false;
  if (!content) return;

  gsap.killTweensOf(content);
  if (reduced.matches) {
    gsap.set(content, { clearProps: "opacity,transform" });
    return;
  }

  gsap.fromTo(
    content,
    { opacity: 0, y: 12 },
    {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
      clearProps: "opacity,transform",
    },
  );
}

document.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;

  const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
  if (
    !link ||
    link.hasAttribute("download") ||
    (link.target && link.target !== "_self")
  )
    return;

  const destination = new URL(link.href, location.href);
  if (
    destination.origin !== location.origin ||
    !["http:", "https:"].includes(destination.protocol)
  )
    return;
  if (
    destination.pathname === location.pathname &&
    destination.search === location.search
  )
    return;
  if (reduced.matches || !content) return;

  event.preventDefault();
  if (leaving) return;
  leaving = true;

  // 語系切換共用導覽動畫，避免另一組轉場同時修改主要內容。
  const switchingLanguage = link.hasAttribute("data-locale-switch");

  gsap.to(content, {
    opacity: 0,
    y: switchingLanguage ? -12 : -8,
    duration: switchingLanguage ? 0.2 : 0.16,
    overwrite: true,
    onComplete: () => location.assign(destination.href),
  });
});

// 從上一頁快取返回時恢復內容，避免保留離場後的透明狀態。
window.addEventListener("pageshow", revealPage);
reduced.addEventListener("change", () => {
  if (!leaving) revealPage();
});
revealPage();
