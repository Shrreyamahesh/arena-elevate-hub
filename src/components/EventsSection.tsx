import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string;
  location: string | null;
  tag: string | null;
  is_past: boolean | null;
}

const EventsSection = () => {
  const [upcoming, setUpcoming] = useState<Event[]>([]);
  const [past, setPast] = useState<Event[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("events").select("*").order("created_at", { ascending: false });
      if (data) {
        setUpcoming(data.filter((e) => !e.is_past));
        setPast(data.filter((e) => e.is_past));
      }
    };
    fetch();
  }, []);

  return (
    <section id="events" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Events</span>
          </h2>
          <p className="text-muted-foreground">Stay updated with our upcoming and past events.</p>
        </div>

        {upcoming.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
            {upcoming.map((event) => (
              <div key={event.id} className="glass rounded-2xl overflow-hidden hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                <div className="h-2 gradient-bg" />
                <div className="p-6">
                  <Badge variant="secondary" className="mb-3">{event.tag || "Event"}</Badge>
                  <h3 className="text-lg font-semibold mb-2 text-card-foreground">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{event.date}</span>
                    {event.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{event.location}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {upcoming.length === 0 && (
          <p className="text-center text-muted-foreground mb-16">No upcoming events. Check back soon!</p>
        )}

        {past.length > 0 && (
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-6 text-center">Past Events</h3>
            <div className="space-y-3">
              {past.map((event) => (
                <div key={event.id} className="flex items-center justify-between glass rounded-xl px-5 py-3">
                  <span className="font-medium text-card-foreground">{event.title}</span>
                  <span className="text-sm text-muted-foreground">{event.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsSection;
