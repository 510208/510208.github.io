import { useSiteI18n } from "@/i18n/react";
("use client");

import { Card, CardContent, CardHeader } from "@ui/card.tsx";
import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";

interface BlogCardProps {
  title: string;
  description?: string;
  pubDate: string; // ISO string from server
  heroImage?: string;
  href: string;
  isLoading?: boolean;
  category: string | string[] | null;
  tags: string[] | null;
}

export default function BlogCard({
  title,
  description,
  pubDate,
  heroImage,
  href,
  category,
  tags,
  isLoading = false,
}: BlogCardProps) {
  const { t, locale } = useSiteI18n();
  const [formattedDate, setFormattedDate] = useState<string>("");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const date = new Date(pubDate);
    setFormattedDate(
      date.toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    );
    setIsHydrated(true);
  }, [pubDate, locale]);

  const card = (
    <Card
      className={`min-h-110 gap-3 overflow-hidden rounded-2xl p-0 backdrop-blur-[10px] transition-all group-focus-visible:border-white/30 hover:border-white/20 ${
        isLoading ? "bg-neutral-800" : "bg-stone-900"
      } relative flex h-full flex-col`}
    >
      {/* 背景圖層 */}
      {!isLoading && heroImage && (
        <div className="absolute inset-0 z-0 overflow-hidden rounded-2xl">
          <img
            src={heroImage}
            alt=""
            loading="lazy"
            className="h-full w-full scale-110 object-cover opacity-10 blur-[20px] transition-all duration-300 group-hover:opacity-15 group-hover:blur-[3px]"
          />
        </div>
      )}

      <CardHeader className="relative z-10 p-0 pb-0">
        {/* Image */}
        <div className="h-50 overflow-hidden bg-neutral-700">
          {!isLoading && heroImage && (
            <img
              src={heroImage}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </CardHeader>

      <CardContent className="relative z-10 flex flex-1 flex-col gap-2.5 p-6 pt-0">
        {/* 主要內容區塊（flex-1 撐開空間） */}
        <div className="flex-1">
          {/* Title */}
          <h3
            className={`text-xl leading-normal font-bold ${
              isLoading
                ? "h-8 animate-pulse rounded-md bg-neutral-700"
                : "text-white"
            }`}
          >
            {!isLoading && title ? title : t("文章載入中...")}
          </h3>
          {/* Description */}
          {!isLoading && description && (
            <p className="line-clamp-2 text-sm leading-relaxed text-neutral-400">
              {description}
            </p>
          )}
        </div>

        {/* Metadata - 固定放在底部 */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-400">
          {!isLoading && isHydrated ? (
            <>
              {/* 文章發表日期 */}
              <div className="flex items-center gap-1.5">
                <CalendarDays size={16} />
                <time dateTime={pubDate}>{formattedDate}</time>
              </div>
            </>
          ) : isLoading ? (
            <div className="h-5 w-32 animate-pulse rounded-md bg-neutral-700" />
          ) : null}
        </div>
      </CardContent>
    </Card>
  );

  if (isLoading) {
    return (
      <div className="block h-full" aria-hidden="true">
        {card}
      </div>
    );
  }

  return (
    <a
      href={href}
      className="group block h-full cursor-pointer rounded-2xl text-inherit no-underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      {card}
    </a>
  );
}
