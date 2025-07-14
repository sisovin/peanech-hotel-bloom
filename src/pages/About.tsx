import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Heart, Star } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Award, number: "25+", label: "Years of Excellence" },
    { icon: Users, number: "50K+", label: "Happy Guests" },
    { icon: Heart, number: "98%", label: "Satisfaction Rate" },
    { icon: Star, number: "5", label: "Star Rating" }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-luxury py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-hotel-dark">
              About <span className="text-primary">Peanech Hotel</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A legacy of luxury hospitality spanning over two decades, where every guest 
              is treated like royalty and every stay becomes an unforgettable experience.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-hotel-dark">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded in 1999, Peanech Hotel emerged from a vision to redefine luxury hospitality. 
                What began as a boutique establishment has grown into one of Manhattan's most prestigious 
                hotels, renowned for its impeccable service and attention to detail.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our commitment to excellence is reflected in every aspect of your stay, from our 
                elegantly appointed suites to our world-class amenities. We believe that true luxury 
                lies in the perfect harmony of comfort, sophistication, and personalized service.
              </p>
              <Button variant="luxury" size="lg">
                Discover Our Heritage
              </Button>
            </div>
            <div className="bg-gradient-hero rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
              <p className="text-lg leading-relaxed mb-6">
                "To create extraordinary experiences that exceed expectations, foster genuine connections, 
                and leave lasting memories for every guest who walks through our doors."
              </p>
              <div className="border-t border-white/20 pt-6">
                <p className="italic">— The Peanech Family</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-hotel-dark">Our Achievements</h2>
            <p className="text-lg text-muted-foreground">Numbers that speak to our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-none bg-white/80 backdrop-blur-sm hover:shadow-card transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-hero rounded-full flex items-center justify-center">
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;