import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Rating Stars */}
          <div className="flex items-center justify-center space-x-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-current text-hotel-gold" />
            ))}
            <span className="ml-3 text-lg font-medium">5-Star Luxury</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Welcome to
            <span className="block bg-gradient-hero bg-clip-text text-transparent">
              PEANECH
            </span>
            <span className="text-3xl md:text-4xl font-light block mt-2">
              Luxury Hotel
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 text-white/90 font-light leading-relaxed max-w-2xl mx-auto">
            Experience unparalleled luxury and comfort in the heart of the city. 
            Where every moment becomes a cherished memory.
          </p>

          {/* Location */}
          <div className="flex items-center justify-center space-x-2 mb-10 text-lg">
            <MapPin className="h-5 w-5 text-hotel-gold" />
            <span>Downtown Manhattan • New York City</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button variant="hero" size="xl" className="min-w-[200px]">
              <Calendar className="mr-2 h-5 w-5" />
              Book Your Stay
            </Button>
            <Button variant="elegant" size="xl" className="min-w-[200px] bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-hotel-dark">
              Explore Rooms
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-hotel-gold mb-2">200+</div>
              <div className="text-sm md:text-base text-white/80 uppercase tracking-wider">Luxury Suites</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-hotel-gold mb-2">50+</div>
              <div className="text-sm md:text-base text-white/80 uppercase tracking-wider">Premium Services</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-hotel-gold mb-2">24/7</div>
              <div className="text-sm md:text-base text-white/80 uppercase tracking-wider">Concierge</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;