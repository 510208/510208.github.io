import { useSiteI18n, withLocale } from "@/i18n/react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@components/ui/hover-card";
import type { ShsiteConfig } from "@/types/shsite.config";
import { cn } from "@lib/utils";

type AwardItem = Omit<ShsiteConfig["rewards"][number], "logo"> & {
  logoUrl: string;
};

const AwardCardContent = ({
  awardItem,
  className,
}: {
  awardItem: AwardItem;
  className?: string;
}) => {
  const { text } = useSiteI18n();
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <div
          // 加上 suppressHydrationWarning 避免因 client-side 動畫插入 inline style 導致的 hydration mismatch
          suppressHydrationWarning
          data-animate-target="award"
          className={cn("sh-awards-animation mb-6", className)}
        >
          <h3 className="text-lg font-semibold">{text(awardItem.title)}</h3>
          <p className="text-sm text-gray-400">
            {text(awardItem.organization)} &middot;{" "}
            {awardItem.year.acquirement.getFullYear()}
          </p>
          {awardItem.aka && (
            <p className="mt-1 text-gray-400">{text(awardItem.aka)}</p>
          )}
        </div>
      </HoverCardTrigger>
      <HoverCardContent
        side="right"
        align="center"
        className="w-80 overflow-hidden p-0"
      >
        <img
          src={awardItem.logoUrl}
          alt={text(awardItem.title)}
          className="aspect-3/1 w-full object-cover"
        />
        <div className="p-4">
          <h2 className="text-xl font-bold">{text(awardItem.title)}</h2>
          <span className="text-sm text-gray-400">
            {awardItem.aka ? (
              <>
                {text(awardItem.aka)}
                <br />
              </>
            ) : (
              ""
            )}
            {text(awardItem.organization)}
          </span>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};

export const AwardCard = withLocale(AwardCardContent);
export default AwardCard;
