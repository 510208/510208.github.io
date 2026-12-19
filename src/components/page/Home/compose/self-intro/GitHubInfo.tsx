import { useSiteI18n, withLocale } from "@/i18n/react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { buttonVariants } from "@components/ui/button";
import { UserPlus } from "lucide-react";
import { SelfAvatar } from "./SelfAvatar";
import { useEffect, useState } from "react";

import { fetchGitHubData, type GitHubData } from "@lib/dashboard/github";
import { Badge } from "@components/ui/badge";

const GitHubInfoContent = () => {
  const { t } = useSiteI18n();
  const [githubData, setGitHubData] = useState<GitHubData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchGitHubData();
      setGitHubData(data);
    };

    fetchData();
  }, []);

  return (
    <>
      <SelfAvatar />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">SamHacker</h3>
          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href="https://github.com/510208"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(
                  "關注 SamHacker 的 GitHub 個人頁面（另開新視窗）",
                )}
                className={buttonVariants()}
              >
                <UserPlus />
                {t("關注")}
                <Badge variant={"default"} className="ml-1 bg-gray-100">
                  {githubData ? githubData.followers : "–"}
                </Badge>
              </a>
            </TooltipTrigger>
            <TooltipContent>
              {t("關注 SamHacker 的 GitHub 個人頁面（另開新視窗）")}
            </TooltipContent>
          </Tooltip>
        </div>
        <p className="mt-4 text-sm">
          {githubData ? githubData.bio : t("熱愛程式設計與開源的開發者。")}
        </p>
      </div>
    </>
  );
};

export const GitHubInfo = withLocale(GitHubInfoContent);
