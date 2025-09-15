import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Clock, Star, Video, Shield, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";

const Hero = () => {
  return (
    <section className="bg-gradient-hero text-primary-foreground py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                <Shield className="h-3 w-3 mr-1" />
                Trusted by 50,000+ patients
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Quality Healthcare 
                <span className="block text-white/90">At Your Fingertips</span>
              </h1>
              
              <p className="text-xl text-white/80 leading-relaxed max-w-lg">
                Connect with certified doctors online. Get expert medical consultation from the comfort of your home - anytime, anywhere.
              </p>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-2xl p-6 shadow-large">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Find Doctor</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search by name or specialty"
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Specialty</label>
                  <Select>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="All specialties" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Medicine</SelectItem>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="dermatology">Dermatology</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="psychiatry">Psychiatry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Enter location"
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
              </div>
              
              <Button variant="medical" size="lg" className="w-full mt-4">
                <Search className="h-4 w-4 mr-2" />
                Find Doctors
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 text-white/90">
              <div className="flex items-center space-x-2">
                <Video className="h-5 w-5" />
                <span className="text-sm">Video Consultation</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span className="text-sm">15min Response</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="text-sm">4.9 Rating</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:block hidden">
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Professional doctor providing online medical consultation"
                className="rounded-2xl shadow-large w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-medium">
                <div className="flex items-center space-x-3">
                  <div className="bg-secondary-light p-2 rounded-lg">
                    <Calendar className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Next Available</p>
                    <p className="text-sm text-muted-foreground">Today, 2:30 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;