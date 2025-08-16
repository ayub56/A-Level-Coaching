import { MapPin, Phone, Star, GraduationCap, DollarSign, Globe, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CoachingOption } from "@/types/coaching";

interface CoachingProfileProps {
  coaching: CoachingOption;
  onBack: () => void;
}

export function CoachingProfile({ coaching, onBack }: CoachingProfileProps) {
  const averageRating = coaching.reviews.length > 0 
    ? coaching.reviews.reduce((sum, review) => sum + review.rating, 0) / coaching.reviews.length 
    : 0;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Academy":
        return <GraduationCap className="h-5 w-5" />;
      case "Online":
        return <Globe className="h-5 w-5" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Academy":
        return "bg-education-blue text-white";
      case "Online":
        return "bg-education-green text-white";
      default:
        return "bg-education-orange text-white";
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating 
            ? "fill-education-orange text-education-orange" 
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <Button 
        onClick={onBack} 
        variant="outline" 
        className="mb-4"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Results
      </Button>

      <Card className="bg-gradient-to-br from-white to-education-light-blue/30">
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-3xl font-bold text-foreground mb-2">
                {coaching.name}
              </CardTitle>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span className="text-lg">{coaching.area}</span>
                </div>
                {averageRating > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {renderStars(Math.round(averageRating))}
                    </div>
                    <span className="text-lg font-medium">
                      {averageRating.toFixed(1)} ({coaching.reviews.length} reviews)
                    </span>
                  </div>
                )}
              </div>
            </div>
            <Badge className={`${getTypeColor(coaching.type)} px-4 py-2 text-sm`}>
              {getTypeIcon(coaching.type)}
              <span className="ml-2">{coaching.type}</span>
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-education-green" />
                Pricing
              </h3>
              <div className="text-2xl font-bold text-education-green">
                PKR {coaching.feePerMonth.min.toLocaleString()} - {coaching.feePerMonth.max.toLocaleString()}
              </div>
              <p className="text-muted-foreground">per subject/month</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Contact Information</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>{coaching.contact}</span>
                </div>
                {coaching.website && (
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    <span className="text-education-blue">{coaching.website}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-3">Subjects Offered</h3>
            <div className="flex flex-wrap gap-2">
              {coaching.subjects.map(subject => (
                <Badge key={subject} variant="outline" className="px-3 py-1">
                  {subject}
                </Badge>
              ))}
            </div>
          </div>

          {coaching.description && (
            <>
              <Separator />
              <div>
                <h3 className="text-xl font-semibold mb-3">About</h3>
                <p className="text-muted-foreground leading-relaxed">{coaching.description}</p>
              </div>
            </>
          )}

          {coaching.reviews.length > 0 && (
            <>
              <Separator />
              <div>
                <h3 className="text-xl font-semibold mb-4">Student Reviews</h3>
                <div className="space-y-4">
                  {coaching.reviews.map((review, index) => (
                    <Card key={index} className="bg-education-light-blue/30">
                      <CardContent className="pt-4">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">{review.student}</span>
                          <div className="flex gap-1">
                            {renderStars(review.rating)}
                          </div>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="flex gap-4 pt-4">
            <Button size="lg" className="flex-1 bg-education-green hover:bg-education-green/90">
              <Phone className="h-5 w-5 mr-2" />
              Contact Now
            </Button>
            <Button size="lg" variant="outline" className="flex-1">
              Save for Later
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}