import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, Video, Phone, MessageCircle, Download, Eye } from "lucide-react";
import { LocalDatabase, type Booking, type Doctor } from "@/lib/database";
import { useToast } from "@/hooks/use-toast";

const BookingHistory = () => {
  const { toast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [userEmail, setUserEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user has provided email to view bookings
    const savedEmail = localStorage.getItem('user_email');
    if (savedEmail) {
      setUserEmail(savedEmail);
      setIsLoggedIn(true);
      loadUserBookings(savedEmail);
    }
  }, []);

  const loadUserBookings = (email: string) => {
    const userBookings = LocalDatabase.getUserBookings(email);
    setBookings(userBookings);
  };

  const handleLogin = () => {
    if (!userEmail) {
      toast({
        title: "Email Required",
        description: "Please enter your email to view bookings",
        variant: "destructive"
      });
      return;
    }

    localStorage.setItem('user_email', userEmail);
    setIsLoggedIn(true);
    loadUserBookings(userEmail);
    
    toast({
      title: "Access Granted",
      description: "Viewing your booking history",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('user_email');
    setIsLoggedIn(false);
    setUserEmail("");
    setBookings([]);
  };

  const getBookingsByStatus = (status: string) => {
    return bookings.filter(booking => booking.status === status);
  };

  const getConsultationTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4 text-primary" />;
      case 'phone': return <Phone className="h-4 w-4 text-primary" />;
      case 'chat': return <MessageCircle className="h-4 w-4 text-primary" />;
      default: return <Video className="h-4 w-4 text-primary" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-secondary-light text-secondary border-secondary';
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'completed': return 'bg-primary-light text-primary border-primary';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const BookingCard = ({ booking }: { booking: Booking }) => {
    const doctor = LocalDatabase.getDoctorById(booking.doctorId);
    
    return (
      <Card className="medical-card">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={doctor?.avatar} alt={doctor?.name} />
              <AvatarFallback>
                {doctor?.name.split(' ').map(n => n[0]).join('') || 'DR'}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{doctor?.name || 'Unknown Doctor'}</h3>
                  <p className="text-sm text-muted-foreground">{doctor?.specialty}</p>
                </div>
                <Badge className={getStatusColor(booking.status)}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{booking.appointmentDate}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{booking.appointmentTime}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {getConsultationTypeIcon(booking.consultationType)}
                  <span className="capitalize">{booking.consultationType} Call</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-primary">₹{booking.totalAmount}</span>
                </div>
              </div>

              {booking.symptoms && (
                <div className="text-sm">
                  <span className="font-medium">Symptoms: </span>
                  <span className="text-muted-foreground">{booking.symptoms}</span>
                </div>
              )}

              <div className="flex space-x-2 pt-2">
                {booking.status === 'confirmed' && (
                  <Button variant="medical" size="sm">
                    Join Consultation
                  </Button>
                )}
                {booking.status === 'completed' && (
                  <>
                    <Button variant="outline" size="sm">
                      <Download className="h-3 w-3 mr-1" />
                      Download Report
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                  </>
                )}
                {booking.status === 'pending' && (
                  <Button variant="outline" size="sm">
                    Cancel Booking
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-muted/30 py-20">
        <div className="container mx-auto px-4 max-w-md">
          <Card>
            <CardHeader className="text-center">
              <CardTitle>Access Your Booking History</CardTitle>
              <p className="text-muted-foreground">
                Enter your email to view your medical consultations
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                />
              </div>
              <Button onClick={handleLogin} className="w-full" variant="medical">
                View My Bookings
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                For demo purposes, any email will work. In production, this would require proper authentication.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Booking History</h1>
            <p className="text-muted-foreground">Manage your medical consultations</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Switch Account
          </Button>
        </div>

        {bookings.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <h3 className="text-lg font-semibold mb-2">No Bookings Found</h3>
              <p className="text-muted-foreground mb-4">
                You haven't made any appointments yet. Book your first consultation!
              </p>
              <Button variant="medical">
                <Calendar className="h-4 w-4 mr-2" />
                Book Appointment
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="bg-muted p-1 rounded-lg">
              <TabsTrigger value="all">All Bookings ({bookings.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({getBookingsByStatus('pending').length})</TabsTrigger>
              <TabsTrigger value="confirmed">Confirmed ({getBookingsByStatus('confirmed').length})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({getBookingsByStatus('completed').length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {bookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              {getBookingsByStatus('pending').map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>

            <TabsContent value="confirmed" className="space-y-4">
              {getBookingsByStatus('confirmed').map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {getBookingsByStatus('completed').map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;