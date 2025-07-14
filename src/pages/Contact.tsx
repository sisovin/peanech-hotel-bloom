import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-luxury py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-hotel-dark">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're here to assist you with reservations, inquiries, or any special requests. 
              Our dedicated team is available 24/7 to ensure your experience is exceptional.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-hotel-dark">Send us a Message</h2>
              <Card className="border-none shadow-elegant">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firstName" className="text-hotel-dark font-medium">First Name</Label>
                        <Input 
                          id="firstName" 
                          placeholder="Enter your first name"
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-hotel-dark font-medium">Last Name</Label>
                        <Input 
                          id="lastName" 
                          placeholder="Enter your last name"
                          className="mt-2"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-hotel-dark font-medium">Email Address</Label>
                      <Input 
                        id="email" 
                        type="email"
                        placeholder="Enter your email address"
                        className="mt-2"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone" className="text-hotel-dark font-medium">Phone Number</Label>
                      <Input 
                        id="phone" 
                        placeholder="Enter your phone number"
                        className="mt-2"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="subject" className="text-hotel-dark font-medium">Subject</Label>
                      <Input 
                        id="subject" 
                        placeholder="What can we help you with?"
                        className="mt-2"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-hotel-dark font-medium">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us more about your inquiry..."
                        className="mt-2 min-h-[120px]"
                      />
                    </div>
                    
                    <Button variant="luxury" className="w-full">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-8 text-hotel-dark">Contact Information</h2>
                <div className="space-y-6">
                  <Card className="border-none bg-gradient-luxury">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-hotel-dark mb-2">Address</h3>
                          <p className="text-muted-foreground">
                            123 Luxury Avenue<br />
                            Manhattan, NY 10001<br />
                            United States
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-none bg-gradient-luxury">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center flex-shrink-0">
                          <Phone className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-hotel-dark mb-2">Phone Numbers</h3>
                          <p className="text-muted-foreground">
                            Main: +1 (555) 123-4567<br />
                            Reservations: +1 (555) 123-4568<br />
                            Concierge: +1 (555) 123-4569
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-none bg-gradient-luxury">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center flex-shrink-0">
                          <Mail className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-hotel-dark mb-2">Email Addresses</h3>
                          <p className="text-muted-foreground">
                            General: info@peanechhotel.com<br />
                            Reservations: book@peanechhotel.com<br />
                            Events: events@peanechhotel.com
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-none bg-gradient-luxury">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center flex-shrink-0">
                          <Clock className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-hotel-dark mb-2">Hours</h3>
                          <p className="text-muted-foreground">
                            Front Desk: 24/7<br />
                            Concierge: 6:00 AM - 12:00 AM<br />
                            Reservations: 8:00 AM - 10:00 PM
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-hotel-dark">Find Us</h2>
            <p className="text-lg text-muted-foreground">
              Located in the heart of Manhattan, we're easily accessible from all major transportation hubs.
            </p>
          </div>
          
          {/* Placeholder for Google Maps */}
          <div className="bg-muted rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-hotel-dark mb-2">Interactive Map</h3>
              <p className="text-muted-foreground">Google Maps integration would be placed here</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;