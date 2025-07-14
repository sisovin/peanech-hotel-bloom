import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-hotel-dark text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">Stay Connected</h3>
          <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive offers, luxury travel tips, and updates on our latest amenities.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder:text-white/70 h-12"
            />
            <Button variant="elegant" className="bg-white text-hotel-dark hover:bg-white/90 h-12 px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo & About */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">P</span>
                </div>
                <div>
                  <div className="font-bold text-xl text-white">PEANECH</div>
                  <div className="text-xs text-white/70 uppercase tracking-wider">HOTEL</div>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed">
                Experience unparalleled luxury and comfort in the heart of Manhattan. 
                Where every moment becomes a cherished memory.
              </p>
              <div className="flex space-x-4">
                <Button size="icon" variant="ghost" className="text-white/70 hover:text-hotel-gold hover:bg-white/10">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white/70 hover:text-hotel-gold hover:bg-white/10">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white/70 hover:text-hotel-gold hover:bg-white/10">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white/70 hover:text-hotel-gold hover:bg-white/10">
                  <Linkedin className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-hotel-gold">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { name: "Home", href: "/" },
                  { name: "About Us", href: "/about" },
                  { name: "Our Rooms", href: "/rooms" },
                  { name: "Services", href: "/services" },
                  { name: "Contact", href: "/contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className="text-white/70 hover:text-hotel-gold transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-hotel-gold">Services</h4>
              <ul className="space-y-3">
                {[
                  "Fine Dining",
                  "Spa & Wellness",
                  "Fitness Center",
                  "Business Center",
                  "Event Planning",
                  "Concierge Service"
                ].map((service) => (
                  <li key={service}>
                    <span className="text-white/70 hover:text-hotel-gold transition-colors duration-300 cursor-pointer">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-hotel-gold">Contact Information</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-hotel-gold mt-1 flex-shrink-0" />
                  <div className="text-white/70">
                    <p>123 Luxury Avenue</p>
                    <p>Manhattan, NY 10001</p>
                    <p>United States</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-hotel-gold flex-shrink-0" />
                  <span className="text-white/70">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-hotel-gold flex-shrink-0" />
                  <span className="text-white/70">info@peanechhotel.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-white/60 text-sm text-center md:text-left">
              © 2024 Peanech Hotel. All Rights Reserved. Designed By Peanech Team
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link to="/privacy" className="text-white/60 hover:text-hotel-gold transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-white/60 hover:text-hotel-gold transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-white/60 hover:text-hotel-gold transition-colors">
                Cookies
              </Link>
              <Link to="/help" className="text-white/60 hover:text-hotel-gold transition-colors">
                Help
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;