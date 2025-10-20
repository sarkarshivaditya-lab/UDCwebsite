import {
  Heart,
  Activity,
  Eye,
  Microscope,
  Scan,
  Home as HomeIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: Heart,
    title: "Computerized E.C.G.",
    description: "Advanced electrocardiogram testing for heart health assessment",
    tests: ["ECG", "Heart Monitoring", "Cardiac Assessment"],
  },
  {
    icon: Eye,
    title: "Digital X-ray (Dr. System)",
    description: "High-quality digital radiography with advanced Dr. System technology",
    tests: ["Chest X-ray", "Bone X-ray", "Joint X-ray", "Spine X-ray"],
  },
  {
    icon: Activity,
    title: "Ambulatory B.P.",
    description: "24-hour blood pressure monitoring for accurate diagnosis",
    tests: ["24-hour BP Monitor", "Hypertension Screening", "BP Analysis"],
  },
  {
    icon: Scan,
    title: "Pulmonary Function Test",
    description: "Comprehensive lung function assessment and respiratory health evaluation",
    tests: ["Spirometry", "Lung Capacity", "Breathing Tests", "Respiratory Analysis"],
  },
  {
    icon: Microscope,
    title: "Computerized Path Lab",
    description: "Fully automatic pathology laboratory with precise diagnostic capabilities",
    tests: ["Blood Tests", "Urine Analysis", "Complete Blood Count", "Biochemistry"],
  },
  {
    icon: Activity,
    title: "Thyroid Function Test",
    description: "Comprehensive thyroid hormone testing and endocrine evaluation",
    tests: ["TSH", "T3", "T4", "Thyroid Profile"],
  },
  {
    icon: Microscope,
    title: "Pap-smear",
    description: "Cervical cancer screening and women's health diagnostic services",
    tests: ["Cervical Screening", "Cancer Detection", "Women's Health"],
  },
  {
    icon: Scan,
    title: "Histopathology & Biopsy",
    description: "Tissue examination and biopsy analysis for accurate diagnosis",
    tests: ["Tissue Analysis", "Biopsy Examination", "Cancer Screening", "Pathology Reports"],
  },
  {
    icon: HomeIcon,
    title: "Home Blood Collection",
    description: "Convenient blood sample collection service at your home for your comfort",
    tests: ["Home Sample Collection", "Doorstep Service", "Patient Comfort", "Safe Collection"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Our Services</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Diagnostic Solutions in Jamshedpur</h2>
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
  );
}
