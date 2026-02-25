import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string;
  location: string | null;
  tag: string | null;
  is_past: boolean | null;
}

const AdminEvents = () => {
  const { toast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Event | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", date: "", location: "", tag: "Event", is_past: false });

  const fetchEvents = async () => {
    const { data } = await supabase.from("events").select("*").order("created_at", { ascending: false });
    setEvents(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchEvents(); }, []);

  const resetForm = () => {
    setForm({ title: "", description: "", date: "", location: "", tag: "Event", is_past: false });
    setEditing(null);
    setShowForm(false);
  };

  const handleSave = async () => {
    if (!form.title || !form.date) {
      toast({ title: "Title and date are required", variant: "destructive" });
      return;
    }
    if (editing) {
      await supabase.from("events").update(form).eq("id", editing.id);
      toast({ title: "Event updated!" });
    } else {
      await supabase.from("events").insert(form);
      toast({ title: "Event created!" });
    }
    resetForm();
    fetchEvents();
  };

  const handleEdit = (event: Event) => {
    setForm({
      title: event.title,
      description: event.description || "",
      date: event.date,
      location: event.location || "",
      tag: event.tag || "Event",
      is_past: event.is_past || false,
    });
    setEditing(event);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    await supabase.from("events").delete().eq("id", id);
    toast({ title: "Event deleted" });
    fetchEvents();
  };

  if (loading) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Events</h2>
        <Button variant="hero" size="sm" onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-1" /> Add Event
        </Button>
      </div>

      {showForm && (
        <div className="glass rounded-2xl p-6 mb-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-foreground">{editing ? "Edit Event" : "New Event"}</h3>
            <Button variant="ghost" size="icon" onClick={resetForm}><X className="h-4 w-4" /></Button>
          </div>
          <Input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-4">
            <Input placeholder="Date (e.g. March 15, 2025)" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            <Input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <Input placeholder="Tag (e.g. Workshop, Hackathon)" value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} />
          <div className="flex items-center gap-2">
            <Switch checked={form.is_past} onCheckedChange={(v) => setForm({ ...form, is_past: v })} />
            <span className="text-sm text-muted-foreground">Mark as past event</span>
          </div>
          <Button variant="hero" onClick={handleSave}>{editing ? "Update" : "Create"}</Button>
        </div>
      )}

      <div className="space-y-3">
        {events.map((event) => (
          <div key={event.id} className="glass rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-card-foreground">{event.title}</p>
              <p className="text-xs text-muted-foreground">{event.date} · {event.location} {event.is_past ? "· Past" : ""}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => handleEdit(event)}><Pencil className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(event.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
          </div>
        ))}
        {events.length === 0 && <p className="text-muted-foreground text-center py-8">No events yet.</p>}
      </div>
    </div>
  );
};

export default AdminEvents;
