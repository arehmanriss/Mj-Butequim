import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fade-in">
          <p className="text-accent font-medium tracking-widest uppercase text-sm">Reservations</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Book a Table
          </h2>
          <p className="text-foreground/70 leading-relaxed">
            Experience authentic Brazilian hospitality in the heart of Reading
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8 animate-slide-up">
            <Card className="p-6 bg-card border-border space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-semibold mb-2">Location</h3>
                  <p className="text-foreground/70">
                    1a Buckland Rd
                    <br />
                    Reading RG2 7SP
                    <br />
                    United Kingdom
                  </p>
                  <a
                    href="https://maps.google.com/?q=1a+Buckland+Rd+Reading+RG2+7SP"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-accent hover:text-accent/80 transition-smooth text-sm font-medium"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-border space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-semibold mb-2">Contact</h3>
                  <p className="text-foreground/70 mb-3">
                    Phone: +44 7591 588318
                    <br />
                    Email: scala@mefnews.com
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://wa.me/447591588318" target="_blank" rel="noopener noreferrer">
                      Message on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-border space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-semibold mb-2">Opening Hours</h3>
                  <div className="space-y-2 text-foreground/70">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-medium">8:00 AM - 11:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-medium">9:00 AM - 11:30 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-medium">9:00 AM - 10:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Map */}
          <div className="animate-scale-in">
            <div className="rounded-lg overflow-hidden h-full min-h-[500px] border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2487.234567890123!2d-0.9876543!3d51.4567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDI3JzI0LjQiTiAwwrA1OSczOS40Ilc!5e0!3m2!1sen!2suk!4v1234567890123!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mj Butequim location map"
              />
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
