import { sourcePath } from "@/i18n/config";
import config from "@shConfig";
import {
  Info,
  Handshake,
  FolderDot,
  LaptopMinimal,
  Gauge,
  MapPin,
  Newspaper,
  House,
} from "@lucide/astro";

// 導覽文字與網址沿用設定，圖示使用 Astro 原生版本以免載入 React。
const icons = {
  About: Info,
  Friends: Handshake,
  Projects: FolderDot,
  Equipments: LaptopMinimal,
  Dashboard: Gauge,
  Map: MapPin,
  Blog: Newspaper,
};
export const navigationLinks = config.navBar.links.map((link) => ({
  ...link,
  icon: icons[link.title as keyof typeof icons] ?? Info,
}));

export const mobileLinks = [
  { title: "Home", alt: "首頁", href: "/", icon: House },
  ...navigationLinks,
];

export function isCurrentPage(path: string, href: string) {
  path = sourcePath(path);
  const current = path.endsWith("/") ? path.slice(0, -1) : path;
  return href === "/"
    ? current === ""
    : current === href || current.startsWith(`${href}/`);
}
