import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, X } from "lucide-react";

interface BlogPost {
  id: string;
  author: string;
  caption: string;
  image_url: string | null;
  likes_count: number | null;
}

const AdminBlog = () => {
  const { toast } = useToast();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ author: "", caption: "", image_url: "" });

  const fetchPosts = async () => {
    const { data } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
    setPosts(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchPosts(); }, []);

  const resetForm = () => {
    setForm({ author: "", caption: "", image_url: "" });
    setEditing(null);
    setShowForm(false);
  };

  const handleSave = async () => {
    if (!form.author || !form.caption) { toast({ title: "Author and caption required", variant: "destructive" }); return; }
    if (editing) {
      await supabase.from("blog_posts").update(form).eq("id", editing.id);
      toast({ title: "Post updated!" });
    } else {
      await supabase.from("blog_posts").insert(form);
      toast({ title: "Post created!" });
    }
    resetForm();
    fetchPosts();
  };

  const handleEdit = (p: BlogPost) => {
    setForm({ author: p.author, caption: p.caption, image_url: p.image_url || "" });
    setEditing(p);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    await supabase.from("blog_posts").delete().eq("id", id);
    toast({ title: "Post deleted" });
    fetchPosts();
  };

  if (loading) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Blog Posts</h2>
        <Button variant="hero" size="sm" onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-1" /> Add Post
        </Button>
      </div>

      {showForm && (
        <div className="glass rounded-2xl p-6 mb-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-foreground">{editing ? "Edit Post" : "New Post"}</h3>
            <Button variant="ghost" size="icon" onClick={resetForm}><X className="h-4 w-4" /></Button>
          </div>
          <Input placeholder="Author name" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
          <Textarea placeholder="Caption / Content" rows={4} value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
          <Input placeholder="Image URL (optional)" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
          <Button variant="hero" onClick={handleSave}>{editing ? "Update" : "Create"}</Button>
        </div>
      )}

      <div className="space-y-3">
        {posts.map((p) => (
          <div key={p.id} className="glass rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-card-foreground">{p.author}</p>
              <p className="text-xs text-muted-foreground line-clamp-1">{p.caption}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => handleEdit(p)}><Pencil className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(p.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
          </div>
        ))}
        {posts.length === 0 && <p className="text-muted-foreground text-center py-8">No posts yet.</p>}
      </div>
    </div>
  );
};

export default AdminBlog;
