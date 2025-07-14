import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Linkedin } from "lucide-react";

const OurTeam = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      position: "General Manager",
      image: "/placeholder.svg",
      email: "sarah@peanechhotel.com",
      phone: "+1 (555) 123-4567",
      linkedin: "#"
    },
    {
      name: "Michael Chen",
      position: "Head Concierge",
      image: "/placeholder.svg",
      email: "michael@peanechhotel.com",
      phone: "+1 (555) 123-4568",
      linkedin: "#"
    },
    {
      name: "Emily Rodriguez",
      position: "Executive Chef",
      image: "/placeholder.svg",
      email: "emily@peanechhotel.com",
      phone: "+1 (555) 123-4569",
      linkedin: "#"
    },
    {
      name: "David Thompson",
      position: "Events Director",
      image: "/placeholder.svg",
      email: "david@peanechhotel.com",
      phone: "+1 (555) 123-4570",
      linkedin: "#"
    },
    {
      name: "Lisa Park",
      position: "Spa Manager",
      image: "/placeholder.svg",
      email: "lisa@peanechhotel.com",
      phone: "+1 (555) 123-4571",
      linkedin: "#"
    },
    {
      name: "James Wilson",
      position: "Guest Relations",
      image: "/placeholder.svg",
      email: "james@peanechhotel.com",
      phone: "+1 (555) 123-4572",
      linkedin: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Meet Our Team
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Dedicated professionals committed to making your stay extraordinary
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              The People Behind Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our experienced team brings passion, expertise, and personalized service 
              to ensure every guest enjoys an unforgettable experience at Peanech Hotel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="group hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover bg-muted"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-hero opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {member.name}
                  </h3>
                  
                  <p className="text-primary font-medium mb-4">
                    {member.position}
                  </p>
                  
                  <div className="flex justify-center space-x-4">
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                    <a
                      href={`tel:${member.phone}`}
                      className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    <a
                      href={member.linkedin}
                      className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </div>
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

export default OurTeam;