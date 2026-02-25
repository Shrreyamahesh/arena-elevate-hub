import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Heart, MessageCircle, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface BlogPost {
  id: string;
  author: string;
  caption: string;
  image_url: string | null;
  likes_count: number | null;
  created_at: string;
}

interface Comment {
  id: string;
  post_id: string;
  commenter_name: string;
  content: string;
  created_at: string;
}

const BlogSection = () => {
  const { toast } = useToast();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [commentForms, setCommentForms] = useState<Record<string, { name: string; email: string; content: string }>>({});
  const [showComments, setShowComments] = useState<Record<string, boolean>>({});

  useEffect(() => {
    supabase.from("blog_posts").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      setPosts(data || []);
    });
  }, []);

  const loadComments = async (postId: string) => {
    const { data } = await supabase.from("blog_comments").select("*").eq("post_id", postId).order("created_at", { ascending: true });
    setComments((prev) => ({ ...prev, [postId]: data || [] }));
  };

  const toggleComments = (postId: string) => {
    const next = !showComments[postId];
    setShowComments((prev) => ({ ...prev, [postId]: next }));
    if (next && !comments[postId]) loadComments(postId);
  };

  const submitComment = async (postId: string) => {
    const form = commentForms[postId];
    if (!form?.name || !form?.email || !form?.content) {
      toast({ title: "All fields are required", variant: "destructive" });
      return;
    }
    await supabase.from("blog_comments").insert({
      post_id: postId,
      commenter_name: form.name,
      commenter_email: form.email,
      content: form.content,
    });
    setCommentForms((prev) => ({ ...prev, [postId]: { name: "", email: "", content: "" } }));
    loadComments(postId);
    toast({ title: "Comment posted!" });
  };

  const formatDate = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <section id="blog" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="gradient-text">Blog</span></h2>
          <p className="text-muted-foreground">Latest updates from our community.</p>
        </div>

        {posts.length > 0 ? (
          <div className="max-w-lg mx-auto space-y-6">
            {posts.map((post) => {
              const form = commentForms[post.id] || { name: "", email: "", content: "" };
              return (
                <div key={post.id} className="glass rounded-2xl overflow-hidden hover:shadow-glow transition-all duration-300">
                  <div className="flex items-center gap-3 p-4 pb-0">
                    <div className="h-10 w-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {post.author.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-card-foreground">{post.author}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(post.created_at)}</p>
                    </div>
                  </div>

                  {post.image_url && (
                    <img src={post.image_url} alt="" className="w-full mt-3 max-h-80 object-cover" />
                  )}

                  <div className="p-4">
                    <p className="text-sm text-card-foreground leading-relaxed">{post.caption}</p>
                  </div>

                  <div className="flex items-center gap-6 px-4 pb-2 text-muted-foreground">
                    <span className="flex items-center gap-1.5 text-sm"><Heart className="h-4 w-4" /> {post.likes_count || 0}</span>
                    <button onClick={() => toggleComments(post.id)} className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors">
                      <MessageCircle className="h-4 w-4" /> Comments
                    </button>
                  </div>

                  {showComments[post.id] && (
                    <div className="px-4 pb-4 space-y-3 border-t border-border pt-3">
                      {(comments[post.id] || []).map((c) => (
                        <div key={c.id} className="text-sm">
                          <span className="font-semibold text-card-foreground">{c.commenter_name}</span>{" "}
                          <span className="text-muted-foreground">{c.content}</span>
                        </div>
                      ))}
                      <div className="space-y-2 pt-2">
                        <div className="grid grid-cols-2 gap-2">
                          <Input placeholder="Name" className="text-xs h-8" value={form.name} onChange={(e) => setCommentForms((p) => ({ ...p, [post.id]: { ...form, name: e.target.value } }))} />
                          <Input placeholder="Email" className="text-xs h-8" value={form.email} onChange={(e) => setCommentForms((p) => ({ ...p, [post.id]: { ...form, email: e.target.value } }))} />
                        </div>
                        <div className="flex gap-2">
                          <Input placeholder="Add a comment..." className="text-xs h-8" value={form.content} onChange={(e) => setCommentForms((p) => ({ ...p, [post.id]: { ...form, content: e.target.value } }))} onKeyDown={(e) => e.key === "Enter" && submitComment(post.id)} />
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => submitComment(post.id)}><Send className="h-3 w-3" /></Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">No blog posts yet. Check back soon!</p>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
