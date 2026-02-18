import { ExternalLink, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Tables } from "@/integrations/supabase/types";

interface BookmarkCardProps {
  bookmark: Tables<"bookmarks">;
  onDelete: (id: string) => Promise<void>;
}

export function BookmarkCard({ bookmark, onDelete }: BookmarkCardProps) {
  const hostname = (() => {
    try {
      return new URL(bookmark.url).hostname.replace("www.", "");
    } catch {
      return bookmark.url;
    }
  })();

  return (
    <div className="glass-card rounded-xl p-4 flex items-center gap-4 group transition-all hover:shadow-md">
      <img
        src={`https://www.google.com/s2/favicons?domain=${hostname}&sz=32`}
        alt=""
        className="w-8 h-8 rounded-md shrink-0"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/placeholder.svg";
        }}
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-medium truncate" style={{ fontFamily: "var(--font-display)" }}>
          {bookmark.title}
        </h3>
        <a
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:text-primary truncate flex items-center gap-1 transition-colors"
        >
          {hostname}
          <ExternalLink className="w-3 h-3 shrink-0" />
        </a>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(bookmark.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
