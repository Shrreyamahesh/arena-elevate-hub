import { Smartphone, Trophy, Wrench, Palette, Brain } from "lucide-react";

const activities = [
  { icon: Smartphone, title: "App Development", desc: "Build real-world mobile and web applications using modern technologies." },
  { icon: Trophy, title: "Hackathons", desc: "Compete in national-level hackathons and coding challenges." },
  { icon: Wrench, title: "Workshops", desc: "Hands-on sessions on React, Flutter, Cloud, and more." },
  { icon: Palette, title: "UI/UX Design", desc: "Craft beautiful, user-centered interfaces and experiences." },
  { icon: Brain, title: "AI Integration", desc: "Explore machine learning and AI-powered applications." },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Us</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We are a community of passionate developers, designers, and innovators building the future of technology — one app at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {activities.map((item) => (
            <div
              key={item.title}
              className="group glass rounded-2xl p-6 card-gradient hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-xl gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
