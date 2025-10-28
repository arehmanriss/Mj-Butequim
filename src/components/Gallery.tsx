import breakfastImage from "@/assets/breakfast-dish.jpg";
import tapiocaImage from "@/assets/tapioca-dish.jpg";
import pasteisImage from "@/assets/pasteis-dish.jpg";
import caipirinhaImage from "@/assets/caipirinha-cocktail.jpg";
import aboutImage from "@/assets/about-interior.jpg";
import heroImage from "@/assets/hero-image.jpg";

const galleryImages = [
  { src: heroImage, alt: "Brazilian cheese bread with melted cheese" },
  { src: aboutImage, alt: "Cozy café interior with warm lighting" },
  { src: tapiocaImage, alt: "Tapioca crepe with strawberries" },
  { src: caipirinhaImage, alt: "Caipirinha cocktail in crystal glass" },
  { src: pasteisImage, alt: "Golden Brazilian pastéis" },
  { src: breakfastImage, alt: "English breakfast on slate plate" },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-32 md:py-48 bg-background relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Editorial Header - Offset */}
        <div className="max-w-6xl mb-24 space-y-6 animate-fade-in">
          <div className="flex items-center gap-4 md:ml-32">
            <div className="h-px w-24 bg-gradient-to-r from-accent to-transparent" />
            <p className="text-accent font-medium tracking-widest uppercase text-xs">Visual Journey</p>
          </div>
          
          <div className="md:ml-32">
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight mb-6">
              Moments at<br />Mj Butequim
            </h2>
            <p className="text-foreground/50 text-lg max-w-xl">
              A glimpse into the warmth, flavour, and atmosphere that makes every visit unforgettable.
            </p>
          </div>
        </div>

        {/* Asymmetrical Gallery Grid - Editorial Layout */}
        <div className="grid grid-cols-12 gap-6 md:gap-8 max-w-7xl mx-auto">
          {/* Large featured image */}
          <div
            className="col-span-12 md:col-span-7 row-span-2 relative group cursor-pointer animate-scale-in overflow-hidden rounded-lg"
          >
            <div className="aspect-[4/3] md:aspect-[16/10] relative">
              <img
                src={galleryImages[0].src}
                alt={galleryImages[0].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-slow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
              {/* Floating label */}
              <div className="absolute bottom-8 left-8 bg-card/80 backdrop-blur-md border border-accent/30 rounded-lg px-6 py-3 opacity-0 group-hover:opacity-100 transition-smooth">
                <p className="text-sm font-medium">Signature Dishes</p>
              </div>
            </div>
          </div>

          {/* Small image */}
          <div
            className="col-span-6 md:col-span-5 relative group cursor-pointer animate-scale-in overflow-hidden rounded-lg"
            style={{ animationDelay: '100ms' }}
          >
            <div className="aspect-square relative">
              <img
                src={galleryImages[1].src}
                alt={galleryImages[1].alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-slow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
            </div>
          </div>

          {/* Small image */}
          <div
            className="col-span-6 md:col-span-5 relative group cursor-pointer animate-scale-in overflow-hidden rounded-lg"
            style={{ animationDelay: '200ms' }}
          >
            <div className="aspect-square relative">
              <img
                src={galleryImages[2].src}
                alt={galleryImages[2].alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-slow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
            </div>
          </div>

          {/* Medium wide image */}
          <div
            className="col-span-12 md:col-span-5 relative group cursor-pointer animate-scale-in overflow-hidden rounded-lg"
            style={{ animationDelay: '300ms' }}
          >
            <div className="aspect-[16/10] relative">
              <img
                src={galleryImages[3].src}
                alt={galleryImages[3].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-slow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
            </div>
          </div>

          {/* Medium wide image offset */}
          <div
            className="col-span-6 md:col-span-4 relative group cursor-pointer animate-scale-in overflow-hidden rounded-lg"
            style={{ animationDelay: '400ms' }}
          >
            <div className="aspect-square relative">
              <img
                src={galleryImages[4].src}
                alt={galleryImages[4].alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-slow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
            </div>
          </div>

          {/* Last image */}
          <div
            className="col-span-6 md:col-span-3 relative group cursor-pointer animate-scale-in overflow-hidden rounded-lg"
            style={{ animationDelay: '500ms' }}
          >
            <div className="aspect-square relative">
              <img
                src={galleryImages[5].src}
                alt={galleryImages[5].alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-slow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
            </div>
          </div>
        </div>

        {/* Instagram CTA - Editorial Style */}
        <div className="mt-32 max-w-4xl mx-auto text-center animate-fade-in">
          <div className="relative bg-card/30 backdrop-blur-sm border border-accent/20 rounded-lg p-12 md:p-16">
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-accent/30 rounded-lg -z-10" />
            <div className="space-y-6">
              <p className="text-foreground/60 text-lg">Follow our daily journey</p>
              <a
                href="https://instagram.com/minascafereading"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-3xl md:text-4xl font-serif font-semibold text-accent hover:text-accent/80 transition-smooth group"
              >
                @minascafereading
                <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
