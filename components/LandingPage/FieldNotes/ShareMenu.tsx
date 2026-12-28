"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  Facebook,
  Instagram,
  Link as LinkIcon,
  Linkedin,
  Mail,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import type { Article } from "./articles";

const SITE_URL = "https://www.innovarehp.com";

interface ShareMenuProps {
  article: Pick<Article, "slug" | "title">;
  className?: string;
  /** Collapse to the icon alone on phones, where the reader bar is tight. */
  compact?: boolean;
}

/** Shares the article's Innovare HP page, not the source URL. */
const ShareMenu = ({ article, className, compact = false }: ShareMenuProps) => {
  const url = `${SITE_URL}/field-notes/${article.slug}`;
  const encodedUrl = encodeURIComponent(url);
  const mailto = `mailto:?subject=${encodeURIComponent(
    article.title,
  )}&body=${encodeURIComponent(`${article.title}\n\n${url}`)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      toast.error("Couldn't copy the link", { description: url });
      return false;
    }
  };

  const handleCopy = async () => {
    if (await copyLink()) toast.success("Link copied");
  };

  // Instagram has no web share link, so hand over the URL to paste instead.
  const handleInstagram = async () => {
    if (await copyLink()) {
      toast.success("Link copied", {
        description: "Paste it into an Instagram story, bio or message.",
        action: {
          label: "Open Instagram",
          onClick: () =>
            window.open(
              "https://www.instagram.com/",
              "_blank",
              "noopener,noreferrer",
            ),
        },
      });
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Share: ${article.title}`}
        className={cn(
          "inline-flex min-h-11 flex-shrink-0 cursor-pointer items-center gap-1.5 text-sm font-semibold transition-colors",
          className,
        )}
      >
        <Share2 aria-hidden className="size-4" />
        <span className={cn(compact && "hidden sm:inline")}>Share</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-44">
        <DropdownMenuItem asChild>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Facebook aria-hidden />
            Facebook
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin aria-hidden />
            LinkedIn
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={handleInstagram}>
          <Instagram aria-hidden />
          Instagram
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href={mailto}>
            <Mail aria-hidden />
            Email
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={handleCopy}>
          <LinkIcon aria-hidden />
          Copy link
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ShareMenu;
