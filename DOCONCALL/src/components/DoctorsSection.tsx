import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import DoctorCard from "./DoctorCard";
import { LocalDatabase, type Doctor } from "@/lib/database";

const DoctorsSection = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [selectedAvailability, setSelectedAvailability] = useState("all");
  const [activeTab, setActiveTab] = useState("all");

  // Load doctors from local database
  useEffect(() => {
    const doctorsData = LocalDatabase.getDoctors();
    setDoctors(doctorsData);
    setFilteredDoctors(doctorsData);
  }, []);

  // Filter doctors based on search and filters
  useEffect(() => {
    let filtered = LocalDatabase.searchDoctors(searchQuery, selectedSpecialty, selectedAvailability);

    // Apply tab filters
    switch (activeTab) {
      case 'available':
        filtered = filtered.filter(doctor => doctor.isOnline);
        break;
      case 'top-rated':
        filtered = filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'nearby':
        // For demo purposes, keeping original order
        break;
    }

    setFilteredDoctors(filtered);
  }, [searchQuery, selectedSpecialty, selectedAvailability, activeTab]);

  const specialties = [
    "All Specialties",
    "General Medicine",
    "Cardiology", 
    "Dermatology",
    "Pediatrics",
    "Psychiatry",
    "Orthopedics",
    "Gynecology"
  ];

  const handleSearch = () => {
    // Search is handled automatically by useEffect
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <Badge className="bg-secondary-light text-secondary border-secondary">
            Find Your Doctor
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold">
            Browse Our Expert Doctors
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Connect with board-certified specialists and experienced doctors for your healthcare needs
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-card rounded-2xl p-6 shadow-soft mb-8">
          <div className="grid lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search doctors by name or specialty"
                  className="pl-10 h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            
            <Select onValueChange={setSelectedSpecialty} defaultValue="all">
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Specialty" />
              </SelectTrigger>
              <SelectContent>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty === "All Specialties" ? "all" : specialty.toLowerCase()}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select onValueChange={setSelectedAvailability} defaultValue="all">
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                <SelectItem value="available">Available Now</SelectItem>
                <SelectItem value="today">Available Today</SelectItem>
                <SelectItem value="tomorrow">Available Tomorrow</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="icon" className="h-12 w-12">
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
              <Button variant="medical" className="flex-1 h-12" onClick={handleSearch}>
                <Filter className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="bg-muted p-1 rounded-lg">
            <TabsTrigger value="all">All Doctors ({doctors.length})</TabsTrigger>
            <TabsTrigger value="available">Available Now ({doctors.filter(d => d.isOnline).length})</TabsTrigger>
            <TabsTrigger value="top-rated">Top Rated</TabsTrigger>
            <TabsTrigger value="nearby">Nearby</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-8">
            {filteredDoctors.length > 0 ? (
              <div className="grid lg:grid-cols-2 gap-6">
                {filteredDoctors.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No doctors found matching your criteria.</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedSpecialty("all");
                    setSelectedAvailability("all");
                    setActiveTab("all");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Load More Button - Only show if there are results */}
        {filteredDoctors.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Doctors
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DoctorsSection;