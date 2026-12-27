import { useSiteI18n, withLocale } from "@/i18n/react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IconButton } from "@/components/ui/icon-button";
import { Earth, Link } from "lucide-react";
import {
  SiDiscord,
  SiGithub,
  SiInstagram,
  SiTwitch,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { Newspaper } from "lucide-react";

const icons = {
  Earth,
  Github: SiGithub,
  Instagram: SiInstagram,
  Newspaper,
  Twitch: SiTwitch,
  Youtube: SiYoutube,
  Discord: SiDiscord,
  Link,
};

type UserAvatarProps = {
  image: string;
  name: string;
};

type LinksProps = {
  name: string;
  links: { icon: keyof typeof icons; to: string; label: string }[];
};

export function UserAvatar({ image, name }: UserAvatarProps) {
  return (
    <Avatar className="h-12 w-12">
      <AvatarImage src={image} />
      <AvatarFallback>{name.charAt(0)}</AvatarFallback>
    </Avatar>
  );
}

function UserLinksContent({ name, links }: LinksProps) {
  const { t } = useSiteI18n();
  return (
    <>
      <div className="flex flex-wrap gap-2 text-xs">
        <TooltipProvider>
          {links.map((link) => {
            const Icon = icons[link.icon];
            return (
              <Tooltip key={link.to}>
                <TooltipTrigger asChild>
                  <IconButton
                    asChild
                    variant="ghost"
                    aria-label={t("{0}的{1}（另開新視窗）", {
                      0: name,
                      1: link.label,
                    })}
                  >
                    <a
                      href={link.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("{0}的{1}（另開新視窗）", {
                        0: name,
                        1: link.label,
                      })}
                    >
                      <Icon className="size-4" />
                    </a>
                  </IconButton>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    {t("{0}的{1}（另開新視窗）", { 0: name, 1: link.label })}
                  </p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </TooltipProvider>
      </div>
    </>
  );
}

export const UserLinks = withLocale(UserLinksContent);
