import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Rooms", href: "/rooms" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  const pagesSubItems = [
    { name: "Booking", href: "/booking" },
    { name: "Our Team", href: "/our-team" },
    { name: "Testimonial", href: "/testimonial" },
    { name: "404 Page", href: "/404" },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-hotel-dark text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>info@peanechhotel.com</span>
            </div>
          </div>
          <div className="text-hotel-gold">
            Luxury Redefined • Experience Excellence
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-border sticky top-0 z-50 shadow-elegant">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <div>
                <div className="font-bold text-xl text-hotel-dark">PEANECH</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">HOTEL</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <NavigationMenu>
                <NavigationMenuList>
                  {navItems.map((item) => (
                    <NavigationMenuItem key={item.name}>
                      <Link
                        to={item.href}
                        className={cn(
                          "relative py-2 px-4 font-medium transition-all duration-300 block",
                          isActive(item.href)
                            ? "text-primary"
                            : "text-foreground hover:text-primary"
                        )}
                      >
                        {item.name}
                        {isActive(item.href) && (
                          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-hero rounded-full" />
                        )}
                      </Link>
                    </NavigationMenuItem>
                  ))}
                  
                  {/* Pages Dropdown */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="font-medium text-foreground hover:text-primary">
                      Pages
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid w-[200px] gap-1 p-2">
                        {pagesSubItems.map((subItem) => (
                          <NavigationMenuLink key={subItem.name} asChild>
                            <Link
                              to={subItem.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">
                                {subItem.name}
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              
              <Button variant="luxury" size="sm">
                Book Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-border shadow-elegant animate-fade-in">
            <div className="container mx-auto px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "block py-3 px-4 rounded-lg font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-gradient-luxury text-primary"
                      : "text-foreground hover:bg-muted"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Pages Section */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-muted-foreground px-4 py-2">
                  Pages
                </div>
                {pagesSubItems.map((subItem) => (
                  <Link
                    key={subItem.name}
                    to={subItem.href}
                    className="block py-3 px-8 rounded-lg font-medium text-foreground hover:bg-muted transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {subItem.name}
                  </Link>
                ))}
              </div>
              
              <div className="pt-4 border-t border-border">
                <Button variant="luxury" className="w-full">
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navigation;