import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Clock, Video, Phone, MessageCircle, CreditCard, User } from "lucide-react";
import { LocalDatabase, type Doctor, type Booking } from "@/lib/database";
import { useToast } from "@/hooks/use-toast";

interface BookingModalProps {
  doctor: Doctor;
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal = ({ doctor, isOpen, onClose }: BookingModalProps) => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    appointmentDate: '',
    appointmentTime: '',
    consultationType: 'video' as 'video' | 'chat' | 'phone',
    symptoms: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBooking = () => {
    try {
      const booking = LocalDatabase.createBooking({
        doctorId: doctor.id,
        patientName: formData.patientName,
        patientEmail: formData.patientEmail,
        patientPhone: formData.patientPhone,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        consultationType: formData.consultationType,
        symptoms: formData.symptoms,
        totalAmount: doctor.consultationFee
      });

      toast({
        title: "Booking Confirmed! 🎉",
        description: `Your appointment with ${doctor.name} has been scheduled for ${formData.appointmentDate} at ${formData.appointmentTime}`,
      });

      onClose();
      setStep(1);
      setFormData({
        patientName: '',
        patientEmail: '',
        patientPhone: '',
        appointmentDate: '',
        appointmentTime: '',
        consultationType: 'video',
        symptoms: ''
      });
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Please try again or contact support.",
        variant: "destructive"
      });
    }
  };

  const isFormValid = () => {
    return formData.patientName && 
           formData.patientEmail && 
           formData.patientPhone && 
           formData.appointmentDate && 
           formData.appointmentTime &&
           formData.consultationType;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={doctor.avatar} alt={doctor.name} />
              <AvatarFallback>{doctor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <span>Book Appointment with {doctor.name}</span>
              <p className="text-sm text-muted-foreground font-normal">{doctor.specialty}</p>
            </div>
          </DialogTitle>
          <DialogDescription>
            Schedule your consultation - Available slots: {doctor.availableSlots.join(', ')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Step Progress */}
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              <User className="h-4 w-4" />
            </div>
            <div className={`flex-1 h-1 ${step >= 2 ? 'bg-primary' : 'bg-muted'}`}></div>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              <Calendar className="h-4 w-4" />
            </div>
            <div className={`flex-1 h-1 ${step >= 3 ? 'bg-primary' : 'bg-muted'}`}></div>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              <CreditCard className="h-4 w-4" />
            </div>
          </div>

          {/* Step 1: Patient Details */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Patient Information</h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={formData.patientName}
                    onChange={(e) => handleInputChange('patientName', e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    placeholder="+91 98765 43210"
                    value={formData.patientPhone}
                    onChange={(e) => handleInputChange('patientPhone', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.patientEmail}
                  onChange={(e) => handleInputChange('patientEmail', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="symptoms">Brief Description of Symptoms</Label>
                <Textarea
                  id="symptoms"
                  placeholder="Please describe your symptoms or reason for consultation"
                  value={formData.symptoms}
                  onChange={(e) => handleInputChange('symptoms', e.target.value)}
                  rows={3}
                />
              </div>

              <Button 
                onClick={() => setStep(2)} 
                className="w-full" 
                variant="medical"
                disabled={!formData.patientName || !formData.patientEmail || !formData.patientPhone}
              >
                Continue to Appointment Details
              </Button>
            </div>
          )}

          {/* Step 2: Appointment Details */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Appointment Details</h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.appointmentDate}
                    onChange={(e) => handleInputChange('appointmentDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time *</Label>
                  <Select onValueChange={(value) => handleInputChange('appointmentTime', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {doctor.availableSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Consultation Type *</Label>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant={formData.consultationType === 'video' ? 'medical' : 'outline'}
                    className="h-auto p-4 flex flex-col items-center space-y-2"
                    onClick={() => handleInputChange('consultationType', 'video')}
                  >
                    <Video className="h-5 w-5" />
                    <span className="text-sm">Video Call</span>
                    <Badge variant="outline" className="text-xs">Most Popular</Badge>
                  </Button>
                  
                  <Button
                    variant={formData.consultationType === 'phone' ? 'medical' : 'outline'}
                    className="h-auto p-4 flex flex-col items-center space-y-2"
                    onClick={() => handleInputChange('consultationType', 'phone')}
                  >
                    <Phone className="h-5 w-5" />
                    <span className="text-sm">Phone Call</span>
                  </Button>
                  
                  <Button
                    variant={formData.consultationType === 'chat' ? 'medical' : 'outline'}
                    className="h-auto p-4 flex flex-col items-center space-y-2"
                    onClick={() => handleInputChange('consultationType', 'chat')}
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span className="text-sm">Text Chat</span>
                  </Button>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button 
                  onClick={() => setStep(3)} 
                  className="flex-1" 
                  variant="medical"
                  disabled={!formData.appointmentDate || !formData.appointmentTime}
                >
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Payment Summary */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Booking Summary</h3>

              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <span>Doctor:</span>
                  <span className="font-medium">{doctor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Specialty:</span>
                  <span>{doctor.specialty}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date & Time:</span>
                  <span>{formData.appointmentDate} at {formData.appointmentTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>Consultation Type:</span>
                  <span className="capitalize">{formData.consultationType} Call</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg font-semibold">
                  <span>Total Amount:</span>
                  <span className="text-primary">₹{doctor.consultationFee}</span>
                </div>
              </div>

              <div className="text-sm text-muted-foreground bg-primary-light p-3 rounded-lg">
                <p className="font-medium text-primary mb-1">Payment Information:</p>
                <p>• You will receive a payment link after booking confirmation</p>
                <p>• Secure payment processing with 256-bit encryption</p>
                <p>• Full refund available up to 2 hours before appointment</p>
              </div>

              <div className="flex space-x-3">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                  Back
                </Button>
                <Button 
                  onClick={handleBooking} 
                  className="flex-1" 
                  variant="medical"
                  disabled={!isFormValid()}
                >
                  Confirm Booking
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;