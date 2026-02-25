import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Project {
  id: string;
  title: string;
  description: string | null;
  tech_stack: string[] | null;
  github_url: string | null;
}

const ProjectsSection = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    supabase.from("projects").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      setProjects(data || []);
    });
  }, []);

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our <span className="gradient-text">Projects</span></h2>
          <p className="text-muted-foreground">Explore what our members have built.</p>
        </div>

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {projects.map((project) => (
              <div key={project.id} className="glass rounded-2xl p-6 card-gradient hover:shadow-glow transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {(project.tech_stack || []).map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">{tech}</Badge>
                  ))}
                </div>
                {project.github_url && (
                  <Button variant="ghost" size="sm" className="self-start gap-1" asChild>
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" /> GitHub
                    </a>
                  </Button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">Projects coming soon!</p>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
