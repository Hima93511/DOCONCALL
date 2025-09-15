import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Video, Clock, Calendar, MapPin } from "lucide-react";
import BookingModal from "./BookingModal";
import { type Doctor } from "@/lib/database";
import drSarahJohnson from "@/assets/doctors/dr-sarah-johnson.jpg";
import drRajeshKumar from "@/assets/doctors/dr-rajesh-kumar.jpg";
import drPriyaSharma from "@/assets/doctors/dr-priya-sharma.jpg";
import drMichaelChen from "@/assets/doctors/dr-michael-chen.jpg";

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard = ({ doctor }: DoctorCardProps) => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Map doctor images
  const doctorImages: { [key: string]: string } = {
    "1": drSarahJohnson,
    "2": drRajeshKumar,
    "3": drPriyaSharma,
    "4": drMichaelChen,
  };

  const doctorImage = doctorImages[doctor.id] || doctor.avatar;

  return (
    <>
      <Card className="medical-card hover:scale-[1.02] transition-all duration-300 cursor-pointer">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="h-16 w-16 border-2 border-primary/20">
                <AvatarImage src={doctorImage} alt={doctor.name} />
                <AvatarFallback className="bg-primary-light text-primary">
                  {doctor.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              {doctor.isOnline && (
                <div className="absolute -bottom-1 -right-1 bg-secondary border-2 border-white rounded-full w-5 h-5 flex items-center justify-center">
                  <Video className="h-2.5 w-2.5 text-white" />
                </div>
              )}
            </div>

            {/* Doctor Info */}
            <div className="flex-1 space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg text-foreground">{doctor.name}</h3>
                  <Badge variant="outline" className="text-xs bg-primary-light text-primary border-primary">
                    {doctor.experience} years exp
                  </Badge>
                </div>
                <p className="text-muted-foreground">{doctor.specialty}</p>
              </div>

              {/* Rating & Reviews */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{doctor.rating}</span>
                  <span className="text-muted-foreground text-sm">({doctor.reviewCount} reviews)</span>
                </div>
                {doctor.isOnline && (
                  <Badge className="bg-secondary-light text-secondary border-secondary text-xs">
                    Available Now
                  </Badge>
                )}
              </div>

              {/* Location & Languages */}
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>{doctor.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span>Speaks: {doctor.languages.join(', ')}</span>
                </div>
              </div>

              {/* Next Available */}
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-foreground">Next available: {doctor.nextAvailable}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <div className="text-lg font-semibold text-primary">
                  ₹{doctor.consultationFee}
                  <span className="text-sm text-muted-foreground font-normal">/consultation</span>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    View Profile
                  </Button>
                  <Button 
                    variant="medical" 
                    size="sm"
                    onClick={() => setIsBookingModalOpen(true)}
                  >
                    <Calendar className="h-3 w-3 mr-1" />
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Booking Modal */}
      <BookingModal
        doctor={doctor}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </>
  );
};

export default DoctorCard;