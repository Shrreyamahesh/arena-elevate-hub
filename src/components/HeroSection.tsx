import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-gradient opacity-80" />
      </div>

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/20 blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/20 blur-[120px] animate-pulse delay-1000" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
          <span className="text-sm font-medium text-primary-foreground/80">🚀 Welcome to the future of app development</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 text-primary-foreground">
          Arena App
          <br />
          <span className="gradient-text">Development Club</span>
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto">
          Build. Innovate. Elevate.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" className="text-base px-8">
            Join Us
          </Button>
          <Button
            variant="heroOutline"
            size="lg"
            className="text-base px-8 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10"
          >
            Explore Projects
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/50">
        <span className="text-xs">Scroll down</span>
        <div className="w-5 h-8 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-1">
          <div className="w-1 h-2 rounded-full bg-primary-foreground/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
