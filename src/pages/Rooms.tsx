import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wifi, Tv, Coffee, Bath, Bed, Users } from "lucide-react";

const Rooms = () => {
  const rooms = [
    {
      name: "Deluxe Suite",
      price: "$299",
      size: "45 m²",
      guests: "2 Guests",
      image: "bg-gradient-to-br from-hotel-gold/20 to-hotel-bronze/20",
      amenities: ["King Bed", "City View", "WiFi", "Mini Bar"],
      description: "Elegant suite with modern amenities and stunning city views."
    },
    {
      name: "Executive Suite",
      price: "$499",
      size: "65 m²", 
      guests: "4 Guests",
      image: "bg-gradient-to-br from-blue-500/20 to-purple-500/20",
      amenities: ["Separate Living Area", "Ocean View", "Premium WiFi", "Jacuzzi"],
      description: "Spacious executive suite perfect for business travelers and families."
    },
    {
      name: "Presidential Suite",
      price: "$899",
      size: "120 m²",
      guests: "6 Guests", 
      image: "bg-gradient-to-br from-purple-500/20 to-pink-500/20",
      amenities: ["Private Terrace", "Butler Service", "Kitchen", "Private Dining"],
      description: "The ultimate luxury experience with personalized service and premium amenities."
    }
  ];

  const amenityIcons = {
    "King Bed": Bed,
    "City View": Tv,
    "WiFi": Wifi,
    "Mini Bar": Coffee,
    "Separate Living Area": Users,
    "Ocean View": Tv,
    "Premium WiFi": Wifi,
    "Jacuzzi": Bath,
    "Private Terrace": Users,
    "Butler Service": Users,
    "Kitchen": Coffee,
    "Private Dining": Users
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-luxury py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-hotel-dark">
              Luxury <span className="text-primary">Accommodations</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Choose from our collection of elegantly designed suites, each offering 
              unparalleled comfort and breathtaking views of the Manhattan skyline.
            </p>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <Card key={index} className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 overflow-hidden border-none">
                <div className={`h-64 ${room.image} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-overlay opacity-60" />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-hotel-dark font-semibold">
                      {room.price}/night
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{room.guests}</span>
                      </span>
                      <span>{room.size}</span>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-hotel-dark group-hover:text-primary transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {room.description}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <h4 className="font-semibold text-hotel-dark">Amenities</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {room.amenities.map((amenity, idx) => {
                        const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons];
                        return (
                          <div key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                            {IconComponent && <IconComponent className="h-4 w-4 text-primary" />}
                            <span>{amenity}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-3">
                    <Button variant="luxury" className="w-full">
                      Book Now
                    </Button>
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Special Offers */}
          <div className="mt-20 bg-gradient-hero rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Special Offers</h2>
            <p className="text-lg mb-8 text-white/90">
              Book your stay for 3 nights or more and enjoy exclusive benefits including complimentary breakfast, 
              spa credits, and late checkout.
            </p>
            <Button variant="elegant" size="lg" className="bg-white text-hotel-dark hover:bg-white/90">
              View All Offers
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Rooms;