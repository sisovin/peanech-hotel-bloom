import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Wifi, Car, Utensils, Dumbbell, Waves, Coffee, Shield, Sparkles } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Utensils,
      title: "Fine Dining",
      description: "World-class restaurants featuring international cuisine crafted by renowned chefs.",
      color: "text-hotel-gold"
    },
    {
      icon: Waves,
      title: "Spa & Wellness",
      description: "Rejuvenate your body and soul with our premium spa treatments and wellness programs.",
      color: "text-blue-500"
    },
    {
      icon: Dumbbell,
      title: "Fitness Center",
      description: "State-of-the-art fitness facility with personal trainers available 24/7.",
      color: "text-green-500"
    },
    {
      icon: Car,
      title: "Valet Parking",
      description: "Complimentary valet parking service for all our valued guests.",
      color: "text-purple-500"
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Seamless connectivity throughout the hotel with premium internet access.",
      color: "text-blue-600"
    },
    {
      icon: Coffee,
      title: "24/7 Room Service",
      description: "Exquisite dining delivered to your room at any hour of the day.",
      color: "text-hotel-bronze"
    },
    {
      icon: Shield,
      title: "Premium Security",
      description: "Advanced security systems ensuring your safety and privacy.",
      color: "text-red-500"
    },
    {
      icon: Sparkles,
      title: "Concierge Service",
      description: "Personal concierge to assist with reservations, tours, and special requests.",
      color: "text-hotel-gold"
    }
  ];

  return (
    <section className="py-20 bg-gradient-luxury">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-hotel-dark">
            Luxury <span className="text-primary">Amenities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Indulge in our world-class amenities designed to exceed your expectations 
            and create unforgettable experiences during your stay.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-card transition-all duration-300 hover:-translate-y-2 border-none bg-white/80 backdrop-blur-sm"
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 relative">
                  <div className="w-16 h-16 mx-auto bg-gradient-luxury rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-hero opacity-0 group-hover:opacity-20 rounded-full transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-hotel-dark group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto shadow-elegant">
            <h3 className="text-3xl font-bold mb-4 text-hotel-dark">
              Ready to Experience Luxury?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Book your stay today and discover why Peanech Hotel is the preferred choice 
              for discerning travelers seeking the finest in hospitality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button variant="luxury" size="lg" className="min-w-[180px]">
                Reserve Now
              </Button>
              <Button variant="elegant" size="lg" className="min-w-[180px]">
                View Our Rooms
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;