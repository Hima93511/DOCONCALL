import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Video, 
  Shield, 
  Clock, 
  Users, 
  Calendar, 
  FileText,
  Heart,
  Award
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Video,
      title: "Video Consultation",
      description: "High-quality video calls with certified doctors from the comfort of your home",
      badge: "Popular"
    },
    {
      icon: Shield,
      title: "100% Secure & Private",
      description: "Your medical data is encrypted and protected with hospital-grade security",
      badge: "Trusted"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Access healthcare anytime, anywhere. Emergency consultations available",
      badge: "Always On"
    },
    {
      icon: Users,
      title: "Expert Doctors",
      description: "Connect with board-certified specialists and experienced general practitioners",
      badge: "Verified"
    },
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description: "Book appointments instantly or schedule for later. Cancel or reschedule anytime",
      badge: "Flexible"
    },
    {
      icon: FileText,
      title: "Digital Prescriptions",
      description: "Get digital prescriptions and medical reports delivered instantly",
      badge: "Instant"
    },
    {
      icon: Heart,
      title: "Health Tracking",
      description: "Monitor your health journey with personalized dashboards and insights",
      badge: "Personal"
    },
    {
      icon: Award,
      title: "Insurance Accepted",
      description: "Most major health insurance plans accepted. Transparent pricing",
      badge: "Affordable"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-primary-light text-primary border-primary">
            Why Choose Doc On Call
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold">
            Healthcare Made Simple & Accessible
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience the future of healthcare with our comprehensive online medical consultation platform
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="medical-card group">
              <CardContent className="p-6 text-center space-y-4">
                <div className="relative">
                  <div className="bg-gradient-primary p-3 rounded-xl w-fit mx-auto group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <Badge 
                    variant="outline" 
                    className="absolute -top-2 -right-4 text-xs bg-secondary-light text-secondary border-secondary"
                  >
                    {feature.badge}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;