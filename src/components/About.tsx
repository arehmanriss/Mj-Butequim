import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/about-interior.jpg";

const About = () => {
  return (
    <section id="about" className="py-32 md:py-48 bg-secondary/20 relative overflow-hidden">
      {/* Ambient glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Asymmetrical Layout */}
        <div className="grid md:grid-cols-12 gap-16 md:gap-8 items-center">
          
          {/* Content - Left side with offset */}
          <div className="md:col-span-5 space-y-8 animate-slide-up md:ml-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-px w-16 bg-gradient-to-r from-accent to-transparent" />
                <p className="text-accent font-medium tracking-widest uppercase text-xs">Our Heritage</p>
              </div>
              
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-none tracking-tight">
                Brazilian Soul,<br />
                <span className="text-accent">European Grace</span>
              </h2>
            </div>

            <div className="space-y-6 text-foreground/70 leading-relaxed text-lg">
              <p>
                Mj Butequim was born from a love for Brazilian home flavours — re-imagined with modern refinement.
                Founded in classic tradition, we provide customers with an elegant and relaxed dining atmosphere,
                exceptional cuisine and impeccable service.
              </p>
              <p>
                Every meal we serve is an unforgettable experience. Our team creates a space that feels like family
                but tastes like fine dining, where warmth meets sophistication in every detail.
              </p>
            </div>

            <div className="pt-6">
              <Button variant="outline" size="lg" asChild className="group">
                <a href="#menu" className="flex items-center gap-2">
                  Discover More
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </Button>
            </div>

            {/* Decorative Line */}
            <div className="flex items-center gap-4 pt-12 opacity-60">
              <div className="h-px w-20 bg-gradient-to-r from-accent to-transparent" />
              <span className="text-xs text-muted-foreground tracking-widest uppercase">Est. Reading, UK</span>
            </div>
          </div>

          {/* Image - Right side with layered offset */}
          <div className="md:col-span-7 relative animate-fade-in">
            {/* Main image with overlay */}
            <div className="relative ml-auto max-w-2xl">
              <div className="aspect-[4/3] overflow-hidden rounded-lg shadow-2xl">
                <img
                  src={aboutImage}
                  alt="Warm Brazilian café interior with wooden tables and pendant lighting"
                  className="w-full h-full object-cover hover:scale-105 transition-slow"
                />
                {/* Subtle gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>
              
              {/* Decorative border frames */}
              <div className="absolute -bottom-8 -left-8 w-64 h-64 border border-accent/30 rounded-lg -z-10" />
              <div className="absolute -top-8 -right-8 w-48 h-48 bg-accent/5 backdrop-blur-sm rounded-lg -z-10" />
              
              {/* Floating accent element */}
              <div className="absolute top-1/2 -left-12 hidden md:block">
                <div className="bg-card/80 backdrop-blur-md border border-accent/30 rounded-lg p-6 shadow-xl">
                  <p className="text-accent font-serif text-4xl font-bold">2021</p>
                  <p className="text-foreground/60 text-sm tracking-wider mt-1">Founded</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
