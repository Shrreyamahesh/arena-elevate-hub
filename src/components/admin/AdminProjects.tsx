import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, X } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string | null;
  tech_stack: string[] | null;
  github_url: string | null;
}

const AdminProjects = () => {
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", tech_stack_str: "", github_url: "" });

  const fetchProjects = async () => {
    const { data } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
    setProjects(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchProjects(); }, []);

  const resetForm = () => {
    setForm({ title: "", description: "", tech_stack_str: "", github_url: "" });
    setEditing(null);
    setShowForm(false);
  };

  const handleSave = async () => {
    if (!form.title) { toast({ title: "Title is required", variant: "destructive" }); return; }
    const payload = {
      title: form.title,
      description: form.description,
      tech_stack: form.tech_stack_str.split(",").map((s) => s.trim()).filter(Boolean),
      github_url: form.github_url,
    };
    if (editing) {
      await supabase.from("projects").update(payload).eq("id", editing.id);
      toast({ title: "Project updated!" });
    } else {
      await supabase.from("projects").insert(payload);
      toast({ title: "Project created!" });
    }
    resetForm();
    fetchProjects();
  };

  const handleEdit = (p: Project) => {
    setForm({
      title: p.title,
      description: p.description || "",
      tech_stack_str: (p.tech_stack || []).join(", "),
      github_url: p.github_url || "",
    });
    setEditing(p);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    await supabase.from("projects").delete().eq("id", id);
    toast({ title: "Project deleted" });
    fetchProjects();
  };

  if (loading) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Projects</h2>
        <Button variant="hero" size="sm" onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-1" /> Add Project
        </Button>
      </div>

      {showForm && (
        <div className="glass rounded-2xl p-6 mb-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-foreground">{editing ? "Edit Project" : "New Project"}</h3>
            <Button variant="ghost" size="icon" onClick={resetForm}><X className="h-4 w-4" /></Button>
          </div>
          <Input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Input placeholder="Tech Stack (comma separated)" value={form.tech_stack_str} onChange={(e) => setForm({ ...form, tech_stack_str: e.target.value })} />
          <Input placeholder="GitHub URL" value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} />
          <Button variant="hero" onClick={handleSave}>{editing ? "Update" : "Create"}</Button>
        </div>
      )}

      <div className="space-y-3">
        {projects.map((p) => (
          <div key={p.id} className="glass rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-card-foreground">{p.title}</p>
              <p className="text-xs text-muted-foreground">{(p.tech_stack || []).join(", ")}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => handleEdit(p)}><Pencil className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(p.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
          </div>
        ))}
        {projects.length === 0 && <p className="text-muted-foreground text-center py-8">No projects yet.</p>}
      </div>
    </div>
  );
};

export default AdminProjects;
