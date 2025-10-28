import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Brazilian cheese bread being pulled apart with melted cheese stretching"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </div>

      {/* Content - Asymmetrical layout */}
      <div className="relative z-10 container mx-auto px-4 py-32 md:py-40">
        <div className="max-w-7xl mx-auto">
          {/* Main headline - offset to left */}
          <div className="space-y-12 animate-fade-in-slow">
            <div className="max-w-5xl">
              <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.95]">
                An Extraordinary<br />
                Taste of{" "}
                <span className="text-gradient-gold">Brazil</span>
              </h1>
            </div>
            
            {/* Subtitle - offset to right with backdrop */}
            <div className="ml-auto max-w-2xl bg-background/40 backdrop-blur-md border border-accent/20 rounded-lg p-8 md:p-10">
              <p className="text-lg md:text-xl text-foreground/90 leading-relaxed">
                From morning coffee to late-night drinks, Mj Butequim brings Brazilian soul to modern European dining
              </p>
            </div>

            {/* CTA Buttons - editorial spacing */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8 md:ml-12">
              <Button size="lg" asChild className="w-full sm:w-auto group">
                <a href="#menu" className="flex items-center justify-center gap-2">
                  Explore Menu
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                <a href="#contact">Find Us</a>
              </Button>
            </div>

            {/* Info Bar - floating style */}
            <div className="pt-16 md:pt-24">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-12 text-sm text-foreground/70">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="tracking-wide">1a Buckland Rd, Reading RG2 7SP</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="tracking-wide">+44 7591 588318</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
