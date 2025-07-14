import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin, Star } from "lucide-react";

const Services = () => {
  const services = [
    {
      category: "Dining & Entertainment",
      items: [
        {
          name: "The Grand Ballroom Restaurant",
          description: "Fine dining experience with award-winning cuisine and sommelier-selected wines.",
          hours: "6:00 PM - 11:00 PM",
          location: "Ground Floor",
          rating: 4.9
        },
        {
          name: "Skybar Lounge",
          description: "Rooftop bar with panoramic city views and craft cocktails.",
          hours: "5:00 PM - 2:00 AM",
          location: "30th Floor",
          rating: 4.8
        },
        {
          name: "Café Peanech",
          description: "Casual dining with fresh pastries, coffee, and light meals throughout the day.",
          hours: "6:00 AM - 10:00 PM",
          location: "Lobby Level",
          rating: 4.7
        }
      ]
    },
    {
      category: "Wellness & Recreation",
      items: [
        {
          name: "Serenity Spa",
          description: "Full-service spa offering massages, facials, and wellness treatments.",
          hours: "9:00 AM - 9:00 PM",
          location: "2nd Floor",
          rating: 4.9
        },
        {
          name: "Fitness Center",
          description: "State-of-the-art gym with personal trainers and yoga classes.",
          hours: "24/7",
          location: "3rd Floor",
          rating: 4.8
        },
        {
          name: "Infinity Pool",
          description: "Heated outdoor pool with stunning city views and poolside service.",
          hours: "6:00 AM - 10:00 PM",
          location: "4th Floor Terrace",
          rating: 4.9
        }
      ]
    },
    {
      category: "Business & Events",
      items: [
        {
          name: "Business Center",
          description: "Fully equipped business facilities with meeting rooms and conference halls.",
          hours: "24/7",
          location: "5th Floor",
          rating: 4.8
        },
        {
          name: "Event Planning",
          description: "Professional event coordination for weddings, corporate events, and celebrations.",
          hours: "9:00 AM - 6:00 PM",
          location: "Concierge Desk",
          rating: 4.9
        },
        {
          name: "Private Dining Rooms",
          description: "Exclusive dining spaces for intimate gatherings and business meals.",
          hours: "By Reservation",
          location: "Various Floors",
          rating: 4.8
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-luxury py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-hotel-dark">
              Premium <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Discover our comprehensive range of luxury services designed to exceed your expectations 
              and enhance every moment of your stay.
            </p>
          </div>
        </div>
      </section>

      {/* Services Sections */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {services.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4 text-hotel-dark">{category.category}</h2>
                <div className="w-24 h-1 bg-gradient-hero mx-auto rounded-full" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((service, serviceIndex) => (
                  <Card key={serviceIndex} className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-none">
                    <CardContent className="p-8">
                      <div className="mb-6">
                        <h3 className="text-xl font-bold mb-3 text-hotel-dark group-hover:text-primary transition-colors">
                          {service.name}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          {service.description}
                        </p>
                        
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2 text-sm">
                            <Clock className="h-4 w-4 text-primary" />
                            <span className="text-muted-foreground">{service.hours}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span className="text-muted-foreground">{service.location}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <Star className="h-4 w-4 text-hotel-gold fill-current" />
                            <span className="text-muted-foreground">{service.rating} Rating</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-hotel-dark">Additional Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our dedicated team is here to ensure every aspect of your stay exceeds expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "24/7 Concierge Service",
              "Airport Transportation",
              "Laundry & Dry Cleaning",
              "Pet Care Services",
              "Tour & Activity Booking",
              "Shopping Assistance",
              "Medical Services",
              "Child Care Services"
            ].map((service, index) => (
              <div key={index} className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-lg hover:bg-white/80 transition-colors">
                <div className="w-12 h-12 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
                <h3 className="font-semibold text-hotel-dark">{service}</h3>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Button variant="luxury" size="lg">
              Request Custom Service
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;