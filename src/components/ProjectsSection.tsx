import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "CampusConnect",
    desc: "A social networking app for college students to connect, share notes, and collaborate.",
    stack: ["React Native", "Firebase", "Node.js"],
    github: "#",
  },
  {
    title: "EventBuzz",
    desc: "Event management platform with ticketing, QR check-in, and real-time notifications.",
    stack: ["Flutter", "Dart", "MongoDB"],
    github: "#",
  },
  {
    title: "StudyAI",
    desc: "AI-powered study assistant that generates summaries, flashcards, and practice tests.",
    stack: ["Python", "OpenAI", "React"],
    github: "#",
  },
  {
    title: "EcoTrack",
    desc: "Carbon footprint tracker with gamification and community challenges.",
    stack: ["React", "Express", "PostgreSQL"],
    github: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground">Explore what our members have built.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.title}
              className="glass rounded-2xl p-6 card-gradient hover:shadow-glow transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">{tech}</Badge>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="self-start gap-1">
                <ExternalLink className="h-4 w-4" /> GitHub
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
