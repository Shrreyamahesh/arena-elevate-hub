import { Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const upcomingEvents = [
  {
    title: "Flutter Workshop 2025",
    date: "March 15, 2025",
    location: "Lab 4, CS Block",
    desc: "Learn cross-platform mobile development with Flutter and Dart.",
    tag: "Workshop",
  },
  {
    title: "Hackathon: CodeSprint",
    date: "April 5-6, 2025",
    location: "Main Auditorium",
    desc: "24-hour hackathon — build, pitch, and win exciting prizes!",
    tag: "Hackathon",
  },
  {
    title: "AI/ML Bootcamp",
    date: "April 20, 2025",
    location: "Online",
    desc: "Intro to machine learning using Python, TensorFlow, and real-world datasets.",
    tag: "Bootcamp",
  },
];

const pastEvents = [
  { title: "React Masterclass", date: "Jan 10, 2025" },
  { title: "UI/UX Design Sprint", date: "Dec 5, 2024" },
  { title: "Open Source Contribution Day", date: "Nov 18, 2024" },
];

const EventsSection = () => {
  return (
    <section id="events" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Events</span>
          </h2>
          <p className="text-muted-foreground">Stay updated with our upcoming and past events.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          {upcomingEvents.map((event) => (
            <div
              key={event.title}
              className="glass rounded-2xl overflow-hidden hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-2 gradient-bg" />
              <div className="p-6">
                <Badge variant="secondary" className="mb-3">{event.tag}</Badge>
                <h3 className="text-lg font-semibold mb-2 text-card-foreground">{event.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{event.desc}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{event.date}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-6 text-center">Past Events</h3>
          <div className="space-y-3">
            {pastEvents.map((event) => (
              <div key={event.title} className="flex items-center justify-between glass rounded-xl px-5 py-3">
                <span className="font-medium text-card-foreground">{event.title}</span>
                <span className="text-sm text-muted-foreground">{event.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
