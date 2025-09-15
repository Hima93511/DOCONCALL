import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Stethoscope, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-primary p-2 rounded-lg">
                <Stethoscope className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <span className="text-lg font-bold text-primary">Doc On Call</span>
                <p className="text-xs text-muted-foreground">Online Medical Consultation</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Connecting patients with qualified doctors through secure, convenient online consultations. 
              Your health, our priority.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Services</h3>
            <div className="space-y-2">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Video Consultation
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Specialist Appointments
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Emergency Consultation
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Health Records
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Prescription Delivery
              </a>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Support</h3>
            <div className="space-y-2">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Help Center
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Contact Us
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Privacy Policy
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Terms of Service
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth text-sm">
                Insurance Partners
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">help@doconcall.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">Mumbai, India</span>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Stay Updated</p>
              <div className="flex space-x-2">
                <Input placeholder="Enter email" className="h-9 text-xs" />
                <Button variant="medical" size="sm">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © 2024 Doc On Call. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <span>🔒 SSL Secured</span>
            <span>•</span>
            <span>HIPAA Compliant</span>
            <span>•</span>
            <span>ISO 27001 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;