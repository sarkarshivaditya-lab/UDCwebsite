import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Stethoscope, 
  Clock, 
  Shield, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar,
  Heart,
  Brain,
  Eye,
  Activity,
  Microscope,
  Scan
} from "lucide-react";

export default function Index() {
  const services = [
    {
      icon: Heart,
      title: "Cardiology Tests",
      description: "ECG, Echo, Stress Tests, and comprehensive cardiac evaluations",
      tests: ["ECG", "Echocardiogram", "Stress Test", "Holter Monitor"]
    },
    {
      icon: Brain,
      title: "Neurology Tests", 
      description: "EEG, nerve conduction studies, and neurological assessments",
      tests: ["EEG", "EMG", "NCV", "Sleep Study"]
    },
    {
      icon: Eye,
      title: "Radiology & Imaging",
      description: "X-Ray, CT Scan, MRI, Ultrasound with latest technology",
      tests: ["X-Ray", "CT Scan", "MRI", "Ultrasound"]
    },
    {
      icon: Microscope,
      title: "Laboratory Tests",
      description: "Complete blood work, pathology, and specialized lab diagnostics",
      tests: ["Blood Tests", "Urine Analysis", "Biopsy", "Cultures"]
    },
    {
      icon: Activity,
      title: "Preventive Screening",
      description: "Health checkups, cancer screening, and wellness packages",
      tests: ["Full Body Checkup", "Cancer Screening", "Diabetes Panel", "Lipid Profile"]
    },
    {
      icon: Scan,
      title: "Specialized Tests",
      description: "Advanced diagnostic procedures and specialized testing",
      tests: ["Endoscopy", "Colonoscopy", "Mammography", "Bone Density"]
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "Quick Results",
      description: "Get your test results within 24-48 hours with our efficient processing system"
    },
    {
      icon: Shield,
      title: "Accurate & Reliable",
      description: "State-of-the-art equipment and certified technicians ensure precise results"
    },
    {
      icon: Stethoscope,
      title: "Expert Team",
      description: "Board-certified radiologists and pathologists with years of experience"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Urban Diagnostics</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
            <Button>Book Appointment</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-6">Trusted Healthcare Partner</Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Advanced Diagnostic Services You Can Trust
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 text-balance">
            Urban Diagnostics provides comprehensive medical testing and imaging services with cutting-edge technology, 
            experienced professionals, and a commitment to your health and wellbeing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Test
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              View Services
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Our Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Diagnostic Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From routine checkups to specialized testing, we offer a complete range of diagnostic services
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.tests.map((test, testIndex) => (
                      <Badge key={testIndex} variant="outline" className="text-xs">
                        {test}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">About Us</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Leading Healthcare Diagnostics Since 2010</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Urban Diagnostics has been serving the community for over a decade, providing accurate and timely diagnostic services. 
                Our state-of-the-art facility is equipped with the latest medical technology and staffed by experienced healthcare professionals.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">50,000+</h3>
                  <p className="text-muted-foreground">Tests Completed</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">15+</h3>
                  <p className="text-muted-foreground">Years Experience</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">24/7</h3>
                  <p className="text-muted-foreground">Emergency Services</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">100%</h3>
                  <p className="text-muted-foreground">Digital Reports</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-lg p-8">
              <h3 className="text-xl font-semibold mb-4">Why Choose Urban Diagnostics?</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium">NABL Accredited</h4>
                    <p className="text-sm text-muted-foreground">Certified quality standards</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium">Fast Turnaround</h4>
                    <p className="text-sm text-muted-foreground">Quick and reliable results</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Stethoscope className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium">Expert Team</h4>
                    <p className="text-sm text-muted-foreground">Experienced professionals</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Contact Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Schedule your appointment or get in touch with our team for any inquiries
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader className="text-center">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
                <CardTitle>Visit Us</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  123 Medical Center Drive<br />
                  Urban City, UC 12345<br />
                  Ground Floor, Medical Plaza
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="text-center">
                <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
                <CardTitle>Call Us</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Main: (555) 123-4567<br />
                  Emergency: (555) 987-6543<br />
                  Available 24/7
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="text-center">
                <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
                <CardTitle>Email Us</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  info@urbandiagnostics.com<br />
                  appointments@urbandiagnostics.com<br />
                  We'll respond within 24 hours
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-12 text-center">
            <Button size="lg" className="text-lg px-8">
              <Calendar className="w-5 h-5 mr-2" />
              Book Your Appointment Now
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold">Urban Diagnostics</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Your trusted partner in healthcare diagnostics, providing accurate and timely medical testing services.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Laboratory Tests</li>
                <li>Radiology & Imaging</li>
                <li>Cardiology Tests</li>
                <li>Health Checkups</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                <li>Book Appointment</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hours</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Monday - Friday: 7:00 AM - 9:00 PM</li>
                <li>Saturday: 8:00 AM - 6:00 PM</li>
                <li>Sunday: 9:00 AM - 5:00 PM</li>
                <li>Emergency: 24/7</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Urban Diagnostics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}