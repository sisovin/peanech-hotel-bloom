import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const Testimonial = () => {
  const testimonials = [
    {
      name: "Alexandra Mitchell",
      location: "New York, USA",
      rating: 5,
      text: "Absolutely stunning hotel with impeccable service. The staff went above and beyond to make our anniversary celebration perfect. The suite was luxurious and the attention to detail was remarkable.",
      date: "December 2024"
    },
    {
      name: "Roberto Silva",
      location: "São Paulo, Brazil", 
      rating: 5,
      text: "From the moment we arrived, we felt like royalty. The concierge team helped us plan the perfect itinerary, and the spa services were world-class. Will definitely return!",
      date: "November 2024"
    },
    {
      name: "Yuki Tanaka",
      location: "Tokyo, Japan",
      rating: 5,
      text: "The perfect blend of modern luxury and warm hospitality. Every meal at the restaurant was exceptional, and the room service was always prompt and professional.",
      date: "October 2024"
    },
    {
      name: "Emma Thompson",
      location: "London, UK",
      rating: 5,
      text: "Outstanding experience from start to finish. The hotel exceeded all expectations with its beautiful architecture, comfortable rooms, and exceptional dining options.",
      date: "September 2024"
    },
    {
      name: "Marcus Weber",
      location: "Berlin, Germany",
      rating: 5,
      text: "Business trip turned into a luxury retreat. The business center facilities were excellent, and the evening at the hotel bar was the perfect way to unwind.",
      date: "August 2024"
    },
    {
      name: "Sophia Martinez",
      location: "Madrid, Spain",
      rating: 5,
      text: "Family vacation made memorable by the incredible staff and facilities. The kids loved the amenities, and we appreciated the family-friendly atmosphere combined with luxury.",
      date: "July 2024"
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-hotel-gold fill-current" : "text-muted-foreground"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Guest Testimonials
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Discover what our valued guests say about their extraordinary experiences
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Experiences That Speak Volumes
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Read authentic reviews from guests who have experienced the luxury, 
              comfort, and exceptional service that defines Peanech Hotel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="relative hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex space-x-1">
                      {renderStars(testimonial.rating)}
                    </div>
                    <Quote className="h-6 w-6 text-primary opacity-50" />
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="border-t border-border pt-4">
                    <h4 className="font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {testimonial.date}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-luxury rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ready to Create Your Own Story?
              </h3>
              <p className="text-muted-foreground mb-6">
                Join our satisfied guests and experience the luxury that has earned us 
                these exceptional reviews.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/booking"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  Book Your Stay
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition-colors font-medium"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonial;