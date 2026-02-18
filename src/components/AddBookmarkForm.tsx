import { useState } from "react";
import { Plus, Link, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface AddBookmarkFormProps {
  onAdd: (title: string, url: string) => Promise<void>;
}

export function AddBookmarkForm({ onAdd }: AddBookmarkFormProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    setSubmitting(true);
    try {
      let normalizedUrl = url.trim();
      if (!/^https?:\/\//i.test(normalizedUrl)) {
        normalizedUrl = "https://" + normalizedUrl;
      }
      await onAdd(title.trim(), normalizedUrl);
      setTitle("");
      setUrl("");
      toast.success("Bookmark added!");
    } catch {
      toast.error("Failed to add bookmark");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-xl p-4 space-y-3">
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-1">
        <Plus className="w-4 h-4" />
        Add a bookmark
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="pl-9"
            required
          />
        </div>
        <div className="relative flex-1">
          <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="pl-9"
            required
          />
        </div>
        <Button type="submit" disabled={submitting} className="shrink-0">
          {submitting ? "Adding..." : "Add"}
        </Button>
      </div>
    </form>
  );
}
