import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2 } from "lucide-react";

const AdminSettings = () => {
  const { toast } = useToast();
  const [emails, setEmails] = useState<{ id: string; email: string }[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchEmails = async () => {
    const { data } = await supabase.from("allowed_admin_emails").select("*").order("created_at", { ascending: false });
    setEmails(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchEmails(); }, []);

  const addEmail = async () => {
    if (!newEmail.includes("@")) { toast({ title: "Enter a valid email", variant: "destructive" }); return; }
    const { error } = await supabase.from("allowed_admin_emails").insert({ email: newEmail.trim().toLowerCase() });
    if (error?.code === "23505") { toast({ title: "Email already added", variant: "destructive" }); return; }
    toast({ title: "Admin email added!" });
    setNewEmail("");
    fetchEmails();
  };

  const removeEmail = async (id: string) => {
    await supabase.from("allowed_admin_emails").delete().eq("id", id);
    toast({ title: "Email removed" });
    fetchEmails();
  };

  if (loading) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Admin Settings</h2>

      <div className="glass rounded-2xl p-6 max-w-lg">
        <h3 className="font-semibold text-foreground mb-4">Allowed Admin Emails</h3>
        <p className="text-sm text-muted-foreground mb-4">
          When a user signs in with one of these Gmail addresses, they'll automatically be granted admin access.
        </p>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="admin@gmail.com"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addEmail()}
          />
          <Button variant="hero" onClick={addEmail}><Plus className="h-4 w-4" /></Button>
        </div>
        <div className="space-y-2">
          {emails.map((e) => (
            <div key={e.id} className="flex items-center justify-between bg-muted rounded-lg px-3 py-2">
              <span className="text-sm text-foreground">{e.email}</span>
              <Button variant="ghost" size="icon" onClick={() => removeEmail(e.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          ))}
          {emails.length === 0 && <p className="text-xs text-muted-foreground">No admin emails configured yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
