import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, Menu, User, Calendar, History } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Stethoscope className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary">Doc On Call</span>
              <span className="text-xs text-muted-foreground">Online Medical Consultation</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className={`transition-smooth ${location.pathname === '/' ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}>
              Find Doctors
            </Link>
            <a href="#specialties" className="text-foreground hover:text-primary transition-smooth">Specialties</a>
            <a href="#how-it-works" className="text-foreground hover:text-primary transition-smooth">How it works</a>
            <Link to="/bookings" className={`transition-smooth ${location.pathname === '/bookings' ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}>
              My Bookings
            </Link>
            <Badge variant="outline" className="bg-secondary-light text-secondary border-secondary">
              24/7 Available
            </Badge>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-3">
            <Link to="/bookings">
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                <History className="h-4 w-4 mr-2" />
                History
              </Button>
            </Link>
            <Button variant="medical" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Book Now
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;