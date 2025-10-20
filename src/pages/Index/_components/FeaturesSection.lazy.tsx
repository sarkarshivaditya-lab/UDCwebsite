import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Clock, Shield, Home } from "lucide-react";

const features = [
  { icon: Clock, title: "Quick Results", description: "Get your test results promptly with our efficient processing system" },
  { icon: Shield, title: "Accurate & Reliable", description: "State-of-the-art equipment and certified technicians ensure precise results" },
  { icon: Home, title: "Home Collection", description: "Convenient blood sample collection service at your doorstep for added comfort" },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 px-4 bg-muted/50" style={{ contentVisibility: "auto", containIntrinsicSize: "1px 800px" }}>
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-primary" aria-hidden />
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
  );
}
