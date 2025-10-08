import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Stethoscope, 
  Clock, 
  Calendar as CalendarIcon,
  Phone,
  Mail,
  Building2,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

export default function Doctors() {
  const doctors = useQuery(api.doctors.getDoctors);

  // Group doctors by chamber
  const chamberGroups = {
    1: doctors?.filter(d => d.chamberNumber === 1) ?? [],
    2: doctors?.filter(d => d.chamberNumber === 2) ?? [],
    3: doctors?.filter(d => d.chamberNumber === 3) ?? [],
    4: doctors?.filter(d => d.chamberNumber === 4) ?? [],
  };

  const getChamberColor = (chamberNum: number) => {
    const colors = {
      1: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
      2: "bg-green-500/10 text-green-700 dark:text-green-400",
      3: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
      4: "bg-orange-500/10 text-orange-700 dark:text-orange-400",
    };
    return colors[chamberNum as keyof typeof colors];
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="https://cdn.hercules.app/file_X9LAcvf4OJKH7eKI61GTtq75" 
              alt="Urban Diagnostics" 
              className="h-10 w-auto"
            />
            <h1 className="text-xl font-bold">Urban Diagnostics</h1>
          </Link>
          <Link to="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 bg-muted/50">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-4">Our Medical Team</Badge>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Available Doctors
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet our experienced medical professionals available in our 4 consultation chambers
          </p>
        </div>
      </section>

      {/* Chambers Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {doctors === undefined ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-8 w-32 mb-2" />
                    <Skeleton className="h-4 w-48" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-24 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((chamberNum) => (
                <Card key={chamberNum} className="overflow-hidden">
                  <CardHeader className={`${getChamberColor(chamberNum)} border-b`}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-background/20 backdrop-blur rounded-lg flex items-center justify-center">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">Chamber {chamberNum}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {chamberGroups[chamberNum as 1 | 2 | 3 | 4].length > 0 
                            ? `${chamberGroups[chamberNum as 1 | 2 | 3 | 4].length} doctor(s) available`
                            : "Currently no doctors assigned"}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-6">
                    {chamberGroups[chamberNum as 1 | 2 | 3 | 4].length > 0 ? (
                      <div className="space-y-6">
                        {chamberGroups[chamberNum as 1 | 2 | 3 | 4].map((doctor) => (
                          <div key={doctor._id} className="border rounded-lg p-4 space-y-3">
                            <div>
                              <h3 className="font-semibold text-lg">{doctor.name}</h3>
                              <p className="text-sm text-primary font-medium">{doctor.specialization}</p>
                              {doctor.qualification && (
                                <p className="text-xs text-muted-foreground mt-1">{doctor.qualification}</p>
                              )}
                            </div>

                            <div className="space-y-2 text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                <span>{doctor.startTime} - {doctor.endTime}</span>
                              </div>
                              
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <CalendarIcon className="w-4 h-4" />
                                <div className="flex flex-wrap gap-1">
                                  {doctor.availableDays.map((day) => (
                                    <Badge key={day} variant="outline" className="text-xs">
                                      {day}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              {doctor.phone && (
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Phone className="w-4 h-4" />
                                  <span>{doctor.phone}</span>
                                </div>
                              )}

                              {doctor.email && (
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Mail className="w-4 h-4" />
                                  <span className="text-xs">{doctor.email}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Stethoscope className="w-12 h-12 mx-auto mb-3 opacity-30" />
                        <p>No doctor currently assigned</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4 bg-muted/50">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Need to Book an Appointment?</h2>
          <p className="text-muted-foreground mb-6">
            Contact us to schedule a consultation with any of our available doctors
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button size="lg">Book Appointment</Button>
            </Link>
            <Button size="lg" variant="outline" asChild>
              <a href="tel:8797920580">Call Us</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-8 px-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Urban Diagnostics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}