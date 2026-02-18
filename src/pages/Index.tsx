import { Bookmark, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useBookmarks } from "@/hooks/useBookmarks";
import { AuthScreen } from "@/components/AuthScreen";
import { AddBookmarkForm } from "@/components/AddBookmarkForm";
import { BookmarkCard } from "@/components/BookmarkCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Index = () => {
  const { user, loading: authLoading, signInWithGoogle, signOut } = useAuth();
  const { bookmarks, loading: bookmarksLoading, addBookmark, deleteBookmark } =
    useBookmarks(user?.id);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <AuthScreen
        onSignIn={async () => {
          try {
            await signInWithGoogle();
          } catch {
            toast.error("Failed to sign in");
          }
        }}
        loading={false}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/60 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-primary" />
            <span className="font-semibold" style={{ fontFamily: "var(--font-display)" }}>
              Smart Bookmarks
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {user.email}
            </span>
            <Button variant="ghost" size="icon" onClick={signOut}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <AddBookmarkForm onAdd={addBookmark} />

        {bookmarksLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading bookmarks…</div>
        ) : bookmarks.length === 0 ? (
          <div className="text-center py-16 space-y-2">
            <Bookmark className="w-10 h-10 text-muted-foreground/40 mx-auto" />
            <p className="text-muted-foreground">No bookmarks yet. Add your first one above!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {bookmarks.map((bookmark) => (
              <BookmarkCard
                key={bookmark.id}
                bookmark={bookmark}
                onDelete={async (id) => {
                  try {
                    await deleteBookmark(id);
                    toast.success("Bookmark deleted");
                  } catch {
                    toast.error("Failed to delete");
                  }
                }}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
