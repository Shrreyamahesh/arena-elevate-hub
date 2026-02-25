import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-lg gradient-bg flex items-center justify-center font-bold text-primary-foreground text-sm">
                A
              </div>
              <span className="font-bold text-foreground">Arena ADC</span>
            </div>
            <p className="text-sm text-muted-foreground">Build. Innovate. Elevate.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3 text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["#about", "#events", "#projects", "#blog", "#contact"].map((href) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                >
                  {href.replace("#", "").charAt(0).toUpperCase() + href.slice(2)}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-3 text-foreground">Connect</h4>
            <div className="flex gap-3">
              {[Github, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Arena App Development Club. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
