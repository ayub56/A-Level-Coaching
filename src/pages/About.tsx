import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  GraduationCap, 
  Mail, 
  Phone, 
  MapPin, 
  Users, 
  Star, 
  Shield, 
  Clock,
  CheckCircle
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <header className="bg-gradient-to-r from-education-blue to-education-green text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <GraduationCap className="h-12 w-12" />
            <h1 className="text-4xl font-bold">About A-Level Coaching Finder</h1>
          </div>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Connecting students with quality A-Level education across Karachi since 2024
          </p>
        </div>
      </header>

      {/* Mission Section */}
      <section className="py-12 bg-gradient-to-b from-education-light-blue to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe every student deserves access to quality A-Level education. Our platform 
              bridges the gap between students and experienced tutors, making it easier to find 
              affordable, reliable coaching options across Karachi.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Platform?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-card transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-education-blue/10 p-3 rounded-full w-fit mb-4">
                  <Shield className="h-8 w-8 text-education-blue" />
                </div>
                <CardTitle className="text-lg">Verified Tutors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">All tutors and academies are thoroughly verified for quality assurance</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-card transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-education-green/10 p-3 rounded-full w-fit mb-4">
                  <Star className="h-8 w-8 text-education-green" />
                </div>
                <CardTitle className="text-lg">Student Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Real feedback from students to help you make informed decisions</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-card transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-education-orange/10 p-3 rounded-full w-fit mb-4">
                  <Clock className="h-8 w-8 text-education-orange" />
                </div>
                <CardTitle className="text-lg">Quick Search</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Find the perfect tutor in minutes with our advanced filtering system</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-card transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-education-blue/10 p-3 rounded-full w-fit mb-4">
                  <CheckCircle className="h-8 w-8 text-education-blue" />
                </div>
                <CardTitle className="text-lg">Transparent Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">No hidden fees - compare prices and find options within your budget</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-education-light-blue to-education-light-green">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-education-blue mb-2">200+</div>
              <p className="text-muted-foreground">Verified Tutors</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-education-green mb-2">15+</div>
              <p className="text-muted-foreground">Areas Covered</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-education-orange mb-2">500+</div>
              <p className="text-muted-foreground">Happy Students</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Get In Touch</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-education-blue" />
                    <span>info@alevelcoachingfinder.pk</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-education-green" />
                    <span>+92-XXX-XXXXXXX</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-education-orange" />
                    <span>Karachi, Pakistan</span>
                  </div>
                  <div className="pt-4">
                    <h4 className="font-semibold mb-2">Business Hours</h4>
                    <p className="text-muted-foreground text-sm">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <Input placeholder="Your Name" />
                    </div>
                    <div>
                      <Input type="email" placeholder="Your Email" />
                    </div>
                    <div>
                      <Input placeholder="Subject" />
                    </div>
                    <div>
                      <Textarea 
                        placeholder="Your Message" 
                        rows={4}
                      />
                    </div>
                    <Button className="w-full bg-education-blue hover:bg-education-blue/90">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;