import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { 
  Stethoscope, 
  Clock, 
  Shield, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar,
  Heart,
  Activity,
  Eye,
  Microscope,
  Scan,
  MessageCircle,
  Home,
  Menu
} from "lucide-react";
import BookingDialog from "./Index/_components/BookingDialog.tsx";

export default function Index() {
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [bookingType, setBookingType] = useState<"lab_visit" | "home_collection">("lab_visit");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBookingClick = (type: "lab_visit" | "home_collection") => {
    setBookingType(type);
    setBookingDialogOpen(true);
  };

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: Heart,
      title: "Computerized E.C.G.",
      description: "Advanced electrocardiogram testing for heart health assessment",
      tests: ["ECG", "Heart Monitoring", "Cardiac Assessment"]
    },
    {
      icon: Eye,
      title: "Digital X-ray (Dr. System)",
      description: "High-quality digital radiography with advanced Dr. System technology",
      tests: ["Chest X-ray", "Bone X-ray", "Joint X-ray", "Spine X-ray"]
    },
    {
      icon: Activity,
      title: "Ambulatory B.P.",
      description: "24-hour blood pressure monitoring for accurate diagnosis",
      tests: ["24-hour BP Monitor", "Hypertension Screening", "BP Analysis"]
    },
    {
      icon: Scan,
      title: "Pulmonary Function Test",
      description: "Comprehensive lung function assessment and respiratory health evaluation",
      tests: ["Spirometry", "Lung Capacity", "Breathing Tests", "Respiratory Analysis"]
    },
    {
      icon: Microscope,
      title: "Computerized Path Lab",
      description: "Fully automatic pathology laboratory with precise diagnostic capabilities",
      tests: ["Blood Tests", "Urine Analysis", "Complete Blood Count", "Biochemistry"]
    },
    {
      icon: Activity,
      title: "Thyroid Function Test",
      description: "Comprehensive thyroid hormone testing and endocrine evaluation",
      tests: ["TSH", "T3", "T4", "Thyroid Profile"]
    },
    {
      icon: Microscope,
      title: "Pap-smear",
      description: "Cervical cancer screening and women's health diagnostic services",
      tests: ["Cervical Screening", "Cancer Detection", "Women's Health"]
    },
    {
      icon: Scan,
      title: "Histopathology & Biopsy",
      description: "Tissue examination and biopsy analysis for accurate diagnosis",
      tests: ["Tissue Analysis", "Biopsy Examination", "Cancer Screening", "Pathology Reports"]
    },
    {
      icon: Home,
      title: "Home Blood Collection",
      description: "Convenient blood sample collection service at your home for your comfort",
      tests: ["Home Sample Collection", "Doorstep Service", "Patient Comfort", "Safe Collection"]
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "Quick Results",
      description: "Get your test results promptly with our efficient processing system"
    },
    {
      icon: Shield,
      title: "Accurate & Reliable",
      description: "State-of-the-art equipment and certified technicians ensure precise results"
    },
    {
      icon: Home,
      title: "Home Collection",
      description: "Convenient blood sample collection service at your doorstep for added comfort"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Urban Diagnostics Jamshedpur | Medical Tests, X-Ray, ECG, Path Lab</title>
        <meta name="description" content="Urban Diagnostics in Jamshedpur offers comprehensive medical testing including Digital X-Ray, ECG, Pathology Lab, Blood Tests, and Home Sample Collection. Book your appointment at P.M. Shopping Mall, Sakchi." />
        <meta name="keywords" content="Urban Diagnostics Jamshedpur, medical testing Jamshedpur, X-Ray Jamshedpur, ECG Jamshedpur, pathology lab Jamshedpur, blood test Jamshedpur, home sample collection, Sakchi diagnostics" />
        <link rel="canonical" href="https://urbdxjsr.com/" />
        <meta property="og:title" content="Urban Diagnostics Jamshedpur | Medical Testing & Diagnostics" />
        <meta property="og:description" content="Book medical tests, X-Ray, ECG, and pathology services in Jamshedpur. Home sample collection available." />
        <meta property="og:url" content="https://urbdxjsr.com/" />
      </Helmet>

      {/* Booking Dialog */}
      <BookingDialog
        open={bookingDialogOpen}
        onOpenChange={setBookingDialogOpen}
        bookingType={bookingType}
      />

      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://cdn.hercules.app/file_X9LAcvf4OJKH7eKI61GTtq75" 
              alt="Urban Diagnostics" 
              className="h-10 w-auto"
            />
            <h1 className="text-xl font-bold">Urban Diagnostics</h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
            <a href="/doctors" className="text-sm font-medium hover:text-primary transition-colors">Doctors</a>
            <Button onClick={() => handleBookingClick("lab_visit")}>Book Appointment</Button>
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <img 
                    src="https://cdn.hercules.app/file_X9LAcvf4OJKH7eKI61GTtq75" 
                    alt="Urban Diagnostics" 
                    className="h-8 w-auto"
                  />
                  Menu
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 mt-8">
                <Button
                  variant="ghost"
                  className="justify-start text-lg h-12"
                  onClick={() => handleNavClick("#services")}
                >
                  Services
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start text-lg h-12"
                  onClick={() => handleNavClick("#pricing")}
                >
                  Pricing
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start text-lg h-12"
                  onClick={() => handleNavClick("#about")}
                >
                  About
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start text-lg h-12"
                  onClick={() => handleNavClick("#contact")}
                >
                  Contact
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start text-lg h-12"
                  onClick={() => {
                    window.location.href = "/doctors";
                  }}
                >
                  Doctors
                </Button>
                <div className="border-t pt-4 mt-2">
                  <Button 
                    className="w-full h-12 text-lg" 
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleBookingClick("lab_visit");
                    }}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Book Appointment
                  </Button>
                  <Button 
                    variant="outline"
                    className="w-full h-12 text-lg mt-3" 
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleBookingClick("home_collection");
                    }}
                  >
                    <Home className="w-5 h-5 mr-2" />
                    Home Collection
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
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
            experienced professionals, and convenient home blood collection service for your comfort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" onClick={() => handleBookingClick("lab_visit")}>
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Test
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8" onClick={() => handleBookingClick("home_collection")}>
              <Home className="w-5 h-5 mr-2" />
              Home Collection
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
              From routine checkups to specialized testing, we offer a complete range of diagnostic services including home collection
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

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Transparent Pricing</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Standard Test Rates</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Fixed, non-negotiable rates for all diagnostic tests. No hidden charges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Blood Sugar Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Blood Sugar Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Blood Sugar (Fasting)</span>
                    <span className="font-semibold">₹60</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Blood Sugar (PP)</span>
                    <span className="font-semibold">₹60</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Blood Sugar (R)</span>
                    <span className="font-semibold">₹60</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HbA1c</span>
                    <span className="font-semibold">₹500</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Kidney Function Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Kidney Function Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Blood Urea</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Creatinine</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Serum Uric Acid</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Blood Urea Nitrogen</span>
                    <span className="font-semibold">₹150</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Renal Function Test (KFT)</span>
                    <span className="font-semibold">₹330</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Liver Function Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Liver Function Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Liver Function Test</span>
                    <span className="font-semibold">₹500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SGOT</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SGPT</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Alkaline Phosphate</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bilirubin (Total)</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bilirubin (Direct)</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bilirubin (Indirect)</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Complete Blood Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Blood Count Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>CBC (Complete Blood Count)</span>
                    <span className="font-semibold">₹350</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CBP (Complete Blood Picture)</span>
                    <span className="font-semibold">₹160</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CBP + ESR</span>
                    <span className="font-semibold">₹220</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ESR</span>
                    <span className="font-semibold">₹80</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Haemoglobin</span>
                    <span className="font-semibold">₹90</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hb Electrophoresis</span>
                    <span className="font-semibold">₹1,200</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Thyroid Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thyroid Function Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>TSH</span>
                    <span className="font-semibold">₹250</span>
                  </div>
                  <div className="flex justify-between">
                    <span>T3, T4, TSH</span>
                    <span className="font-semibold">₹500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>FT3, FT4, TSH</span>
                    <span className="font-semibold">₹800</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lipid Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Lipid & Cholesterol</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Lipid Profile</span>
                    <span className="font-semibold">₹500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cholesterol</span>
                    <span className="font-semibold">₹220</span>
                  </div>
                  <div className="flex justify-between">
                    <span>S. Triglycerides</span>
                    <span className="font-semibold">₹220</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vitamins & Minerals */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Vitamins & Minerals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Vitamin D</span>
                    <span className="font-semibold">₹1,400</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Vitamin B12</span>
                    <span className="font-semibold">₹1,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Folic Acid</span>
                    <span className="font-semibold">₹800</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Serum Calcium</span>
                    <span className="font-semibold">₹220</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Serum Iron</span>
                    <span className="font-semibold">₹600</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Serum Ferritin</span>
                    <span className="font-semibold">₹700</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Serum Phosphorus</span>
                    <span className="font-semibold">₹300</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Infection Screening */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Infection Screening</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Dengue Card Test</span>
                    <span className="font-semibold">₹900</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Malaria Parasite (Card)</span>
                    <span className="font-semibold">₹280</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Malaria Slide</span>
                    <span className="font-semibold">₹100</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HIV 1 & 2</span>
                    <span className="font-semibold">₹380</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HCV</span>
                    <span className="font-semibold">₹300</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HBsAg</span>
                    <span className="font-semibold">₹300</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mantoux Test</span>
                    <span className="font-semibold">₹250</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VDRL</span>
                    <span className="font-semibold">₹150</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enzyme Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Enzyme Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Serum Amylase</span>
                    <span className="font-semibold">₹550</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Serum Lipase</span>
                    <span className="font-semibold">₹550</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Other Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Other Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Sickling Test</span>
                    <span className="font-semibold">₹800</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Urine Routine & Deposit</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Urine for BS/BP</span>
                    <span className="font-semibold">₹120</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Urine Culture & Sensitivity</span>
                    <span className="font-semibold">₹250</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Specialized Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Specialized Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Serum Electrolyte</span>
                    <span className="font-semibold">₹500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Serum Protein (Total)</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Albumin</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Globulin</span>
                    <span className="font-semibold">₹110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Serum IgE</span>
                    <span className="font-semibold">₹700</span>
                  </div>
                  <div className="flex justify-between">
                    <span>RA Test</span>
                    <span className="font-semibold">₹330</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CRP</span>
                    <span className="font-semibold">₹500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Blood Group</span>
                    <span className="font-semibold">₹100</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Coagulation Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Coagulation Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Prothrombin Time Test</span>
                    <span className="font-semibold">₹330</span>
                  </div>
                  <div className="flex justify-between">
                    <span>BT & CT</span>
                    <span className="font-semibold">₹80</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hormone Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Hormone Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>PRL</span>
                    <span className="font-semibold">₹450</span>
                  </div>
                  <div className="flex justify-between">
                    <span>S. PSA</span>
                    <span className="font-semibold">₹600</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* X-ray Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">X-ray Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Chest X-ray</span>
                    <span className="font-semibold">₹300</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Spine</span>
                    <span className="font-semibold">₹450</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Both Legs and Knee</span>
                    <span className="font-semibold">₹600</span>
                  </div>
                  <div className="flex justify-between">
                    <span>IVP</span>
                    <span className="font-semibold">₹3,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HSG</span>
                    <span className="font-semibold">₹2,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Barium Swallow</span>
                    <span className="font-semibold">₹2,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Barium Meal</span>
                    <span className="font-semibold">₹3,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cardiac & Pulmonary Tests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Cardiac & Pulmonary Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>ECG</span>
                    <span className="font-semibold">₹300</span>
                  </div>
                  <div className="flex justify-between">
                    <span>PFT</span>
                    <span className="font-semibold">₹700</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              All prices are fixed and non-negotiable. Home collection service available for applicable tests.
            </p>
            <Button size="lg" className="text-lg px-8" onClick={() => handleBookingClick("lab_visit")}>
              <Calendar className="w-5 h-5 mr-2" />
              Book Your Test Now
            </Button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">About Us</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Your New Healthcare Diagnostics Partner</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Urban Diagnostics is your trusted partner for comprehensive medical testing and imaging services. 
                Our state-of-the-art facility is equipped with the latest medical technology and staffed by experienced healthcare professionals 
                committed to providing accurate and timely diagnostic services.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">Latest</h3>
                  <p className="text-muted-foreground">Technology</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">Expert</h3>
                  <p className="text-muted-foreground">Medical Team</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">Home</h3>
                  <p className="text-muted-foreground">Collection Service</p>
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
                    <h4 className="font-medium">Quality Assured</h4>
                    <p className="text-sm text-muted-foreground">Certified quality standards and protocols</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Home className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium">Home Collection</h4>
                    <p className="text-sm text-muted-foreground">Convenient sample collection at your doorstep</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Stethoscope className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium">Professional Care</h4>
                    <p className="text-sm text-muted-foreground">Experienced and caring staff</p>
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
                  P.M. Shopping Mall, Second Floor, S-1<br />
                  Tank Road, Near Sitla Mandir<br />
                  Sakchi, Jamshedpur-831001<br />
                  Jharkhand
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
                  📞 8797920580<br />
                  📞 8825201229<br />
                  Available for appointments
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="text-center">
                <MessageCircle className="w-8 h-8 text-primary mx-auto mb-4" />
                <CardTitle>WhatsApp & Email</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  💬 919430140600<br />
                  📧 urbandiagnostic7@gmail.com<br />
                  Quick responses available
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-12 text-center">
            <Button size="lg" className="text-lg px-8 mr-4" onClick={() => handleBookingClick("lab_visit")}>
              <Calendar className="w-5 h-5 mr-2" />
              Book Your Appointment Now
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8" onClick={() => handleBookingClick("home_collection")}>
              <Home className="w-5 h-5 mr-2" />
              Request Home Collection
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="https://cdn.hercules.app/file_X9LAcvf4OJKH7eKI61GTtq75" 
                  alt="Urban Diagnostics" 
                  className="h-8 w-auto"
                />
                <h3 className="text-lg font-semibold">Urban Diagnostics</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Your trusted partner in healthcare diagnostics, providing accurate and timely medical testing services in Jamshedpur.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Digital X-ray</li>
                <li>Computerized ECG</li>
                <li>Path Lab Tests</li>
                <li>Home Blood Collection</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>📞 8797920580</li>
                <li>📞 8825201229</li>
                <li>💬 919430140600</li>
                <li>📧 urbandiagnostic7@gmail.com</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hours & Location</h4>
              <p className="text-sm text-muted-foreground mb-3">
                <strong>Monday - Saturday:</strong><br />
                8:00 AM - 8:00 PM<br />
                <strong>Sunday:</strong><br />
                8:00 AM - 12:00 PM
              </p>
              <p className="text-sm text-muted-foreground">
                P.M. Shopping Mall, Second Floor<br />
                Tank Road, Near Sitla Mandir<br />
                Sakchi, Jamshedpur-831001
              </p>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Urban Diagnostics. All rights reserved.</p>
            <p className="mt-2">
              Website made and managed by{" "}
              <a 
                href="mailto:sarkar.shivaditya@gmail.com" 
                className="text-primary hover:underline font-medium"
              >
                Shivaditya Sarkar
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}