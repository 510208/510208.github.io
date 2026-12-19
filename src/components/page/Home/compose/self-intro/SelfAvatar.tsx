import { useSiteI18n } from "@/i18n/react";
import { Avatar, AvatarFallback, AvatarImage } from "@components/ui/avatar";

export const SelfAvatar = () => {
  const { t } = useSiteI18n();
  return (
    <Avatar size="lg">
      <AvatarImage
        src="https://gravatar.com/avatar/f7598bd8d4aba38d7219341f81a162fc842376b3b556b1995cbb97271d9e2915.webp?&size=40"
        alt={t("頭像")}
        loading="lazy"
      />
      <AvatarFallback>SH</AvatarFallback>
    </Avatar>
  );
};
