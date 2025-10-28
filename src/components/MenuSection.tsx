import { useState } from "react";
import { ChevronDown } from "lucide-react";

const menuCategories = [
  {
    title: "Breakfasts",
    items: [
      { name: "Farmhouse Breakfast", price: "£14.99", description: "Duck eggs, bacon, sausage, beans, toast" },
      { name: "Plain Breakfast", price: "£7.49", description: "Bacon, egg, tomato, hash brown, beans, toast" },
    ]
  },
  {
    title: "Tapioca & Omelettes",
    items: [
      { name: "Morango e Nutella", price: "£7.49", description: "Sweet tapioca with strawberries and Nutella" },
      { name: "Presunto Queijo, Tomate & Orégano", price: "£7.49", description: "Ham, cheese, tomato, oregano" },
      { name: "Frango Queijo, Tomate & Orégano", price: "£7.49", description: "Chicken, cheese, tomato, oregano" },
      { name: "Omelette", price: "£7.99", description: "Served with salad or chips" },
    ]
  },
  {
    title: "Pastéis",
    items: [
      { name: "Queijo / Carne / Pizza / Frango", price: "£7.49", description: "Choose: cheese, beef, pizza, or chicken" },
    ],
    addons: "Add-ons: Corn, Olives, Guava, Palm Hearts, Cottage Cheese (+£0.50)"
  },
  {
    title: "Servings & Soups",
    items: [
      { name: "Chicken Heart", price: "£9.99", description: "Traditional Brazilian style" },
      { name: "Tilapia Skewers", price: "£15.99", description: "Grilled with Brazilian spices" },
      { name: "Rump Steak with Cassava & Bacon", price: "£25.99", description: "Premium cut with traditional sides" },
      { name: "Beef Rib Broth", price: "£5.99", description: "Slow-cooked comfort in a bowl" },
    ]
  },
  {
    title: "Drinks & Spirits",
    items: [
      { name: "Caipiroska MJ", price: "£11.99", description: "House signature cocktail" },
      { name: "Caipirinha Limão", price: "£10.99", description: "Classic Brazilian lime cocktail" },
      { name: "Budweiser, Stella, Corona", price: "£3.99", description: "330ml bottles" },
      { name: "House Wine (Red/White)", price: "£24.99", description: "Carefully selected bottles" },
    ]
  },
];

const MenuSection = () => {
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  return (
    <section id="menu" className="py-32 md:py-40 bg-background relative overflow-hidden">
      {/* Subtle glow background effect */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Offset Header - Editorial Style */}
        <div className="max-w-5xl mb-20 space-y-6 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-accent to-transparent" />
            <p className="text-accent font-medium tracking-widest uppercase text-xs">
              Curated Selection
            </p>
          </div>
          
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight">
            Our Menu
          </h2>
          
          <p className="text-foreground/60 text-lg leading-relaxed max-w-2xl ml-24">
            From morning comfort to evening indulgence — every dish tells a story of Brazilian tradition reimagined.
          </p>
        </div>

        {/* Interactive Menu Categories */}
        <div className="max-w-6xl mx-auto space-y-6">
          {menuCategories.map((category, index) => (
            <div
              key={category.title}
              className="animate-slide-up border-b border-accent/20 pb-6"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Category Header */}
              <button
                onClick={() => setOpenCategory(openCategory === category.title ? null : category.title)}
                className="w-full flex items-center justify-between py-6 group hover:opacity-80 transition-smooth"
              >
                <div className="flex items-center gap-8">
                  <span className="text-accent/40 font-serif text-sm tracking-widest">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl font-semibold text-left">
                    {category.title}
                  </h3>
                </div>
                <ChevronDown 
                  className={`w-6 h-6 text-accent transition-transform duration-500 ${
                    openCategory === category.title ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Category Items - Collapsible */}
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openCategory === category.title ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pl-20 pr-8 pt-4 pb-8 space-y-8">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex justify-between items-start gap-8 group/item hover:translate-x-2 transition-transform duration-300"
                    >
                      <div className="flex-1 space-y-2">
                        <div className="flex items-baseline gap-4">
                          <h4 className="font-medium text-lg group-hover/item:text-accent transition-colors">
                            {item.name}
                          </h4>
                          <div className="flex-1 border-b border-dotted border-accent/20 mb-1" />
                        </div>
                        <p className="text-sm text-foreground/50 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-accent font-medium text-lg tracking-wide whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                  ))}
                  
                  {category.addons && (
                    <p className="text-xs text-foreground/40 italic pt-4 border-t border-accent/10">
                      {category.addons}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section - Offset Layout */}
        <div className="mt-32 max-w-5xl mx-auto">
          <div className="relative bg-card/30 backdrop-blur-sm border border-accent/20 rounded-lg p-12 md:p-16">
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-accent/30 rounded-lg -z-10" />
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="font-serif text-3xl md:text-4xl font-semibold">
                  Want to see more?
                </h3>
                <p className="text-foreground/60 text-lg max-w-2xl">
                  Request our complete menu with seasonal specials, full drinks list, and daily offerings.
                </p>
              </div>
              
              <a
                href="https://wa.me/447591588318"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-4 text-sm font-medium tracking-wide uppercase rounded-md bg-accent/10 border border-accent hover:bg-accent/20 transition-smooth group"
              >
                Request Full Menu via WhatsApp
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
