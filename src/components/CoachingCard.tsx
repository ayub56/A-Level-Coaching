import { MapPin, Phone, Star, GraduationCap, DollarSign, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CoachingOption } from "@/types/coaching";

interface CoachingCardProps {
  coaching: CoachingOption;
  onViewDetails: (id: string) => void;
}

export function CoachingCard({ coaching, onViewDetails }: CoachingCardProps) {
  const averageRating = coaching.reviews.length > 0 
    ? coaching.reviews.reduce((sum, review) => sum + review.rating, 0) / coaching.reviews.length 
    : 0;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Academy":
        return <GraduationCap className="h-4 w-4" />;
      case "Online":
        return <Globe className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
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

  return (
    <Card className="hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-education-light-blue/30">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-bold text-foreground">{coaching.name}</CardTitle>
          <Badge className={getTypeColor(coaching.type)} variant="secondary">
            {getTypeIcon(coaching.type)}
            <span className="ml-1">{coaching.type}</span>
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
              <span>{averageRating.toFixed(1)} ({coaching.reviews.length})</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-education-green" />
          <span className="font-semibold text-education-green">
            PKR {coaching.feePerMonth.min.toLocaleString()} - {coaching.feePerMonth.max.toLocaleString()}/month
          </span>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Subjects:</p>
          <div className="flex flex-wrap gap-1">
            {coaching.subjects.slice(0, 3).map(subject => (
              <Badge key={subject} variant="outline" className="text-xs">
                {subject}
              </Badge>
            ))}
            {coaching.subjects.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{coaching.subjects.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {coaching.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">{coaching.description}</p>
        )}

        <div className="flex gap-2 pt-2">
          <Button 
            onClick={() => onViewDetails(coaching.id)} 
            className="flex-1 bg-education-blue hover:bg-education-blue/90"
          >
            View Details
          </Button>
          <Button variant="outline" size="icon">
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}