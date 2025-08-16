import { useNavigate } from "react-router-dom";
import { GraduationCap, MapPin, Users, Star, Search, ArrowRight, TrendingUp, Clock } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { coachingOptions } from "@/data/coachingData";

const Index = () => {
  const navigate = useNavigate();

  const handleQuickSearch = () => {
    navigate("/search");
  };

  const featuredCoaching = coachingOptions.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-education-blue to-education-green text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center items-center gap-3 mb-6">
              <GraduationCap className="h-16 w-16" />
              <h1 className="text-5xl font-bold">A-Level Coaching Finder</h1>
            </div>
            <p className="text-2xl text-white/90 mb-8">
              Find the best A-Level coaching academies and tutors in Karachi
            </p>
            <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
              Compare prices, read reviews, and connect with verified tutors. From PKR 5,000 to 40,000 per month - find the perfect match for your budget and learning needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <div className="flex gap-2 w-full sm:w-auto">
                <Input 
                  placeholder="Search subjects, areas, or coaching names..." 
                  className="flex-1 h-12 text-black bg-white"
                />
                <Button 
                  onClick={handleQuickSearch}
                  size="lg" 
                  className="bg-education-orange hover:bg-education-orange/90 h-12"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            <div className="flex justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>200+ Verified Tutors</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>All Areas in Karachi</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                <span>Real Student Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-gradient-to-b from-education-light-blue to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <Card className="hover:shadow-card transition-shadow">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-education-blue mb-2">200+</div>
                <p className="text-muted-foreground">Verified Tutors</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-card transition-shadow">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-education-green mb-2">15+</div>
                <p className="text-muted-foreground">Areas Covered</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-card transition-shadow">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-education-orange mb-2">9</div>
                <p className="text-muted-foreground">A-Level Subjects</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-card transition-shadow">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-education-blue mb-2">500+</div>
                <p className="text-muted-foreground">Happy Students</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Coaching */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Coaching Options</h2>
            <p className="text-muted-foreground text-lg">Top-rated tutors and academies recommended by students</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {featuredCoaching.map(coaching => {
              const averageRating = coaching.reviews.length > 0 
                ? coaching.reviews.reduce((sum, review) => sum + review.rating, 0) / coaching.reviews.length 
                : 0;

              return (
                <Card key={coaching.id} className="hover:shadow-card transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{coaching.name}</CardTitle>
                      <Badge className="bg-education-blue text-white">
                        {coaching.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{coaching.area}</span>
                      </div>
                      {averageRating > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-education-orange text-education-orange" />
                          <span>{averageRating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-education-green font-semibold mb-3">
                      PKR {coaching.feePerMonth.min.toLocaleString()} - {coaching.feePerMonth.max.toLocaleString()}/month
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {coaching.subjects.slice(0, 2).map(subject => (
                        <Badge key={subject} variant="outline" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                      {coaching.subjects.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{coaching.subjects.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Button 
              onClick={() => navigate("/search")}
              size="lg" 
              className="bg-education-blue hover:bg-education-blue/90"
            >
              View All Coaching Options
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 bg-gradient-to-r from-education-light-green to-education-light-blue">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Find your perfect A-Level tutor in 3 simple steps</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-education-blue text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Search & Filter</h3>
              <p className="text-muted-foreground">Use our advanced filters to find tutors by subject, area, price range, and coaching type.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-education-green text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Compare & Review</h3>
              <p className="text-muted-foreground">Read real student reviews, compare prices, and check tutor profiles to make an informed decision.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-education-orange text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Connect & Start</h3>
              <p className="text-muted-foreground">Contact your chosen tutor directly and begin your A-Level journey with confidence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-education-blue to-education-green text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Excel in Your A-Levels?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students who have found their perfect A-Level tutor through our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate("/search")}
              size="lg" 
              className="bg-white text-education-blue hover:bg-white/90"
            >
              Find Your Tutor
              <Search className="h-5 w-5 ml-2" />
            </Button>
            <Button 
              onClick={() => navigate("/add-coaching")}
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-education-blue"
            >
              Become a Tutor
              <TrendingUp className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-80">
            © 2024 A-Level Coaching Finder Karachi. Helping students find quality education.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
