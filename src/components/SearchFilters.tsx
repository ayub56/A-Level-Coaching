import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { subjects, areas, coachingTypes } from "@/data/coachingData";
import { SearchFilters as SearchFiltersType } from "@/types/coaching";

interface SearchFiltersProps {
  onSearch: (query: string, filters: SearchFiltersType) => void;
}

export function SearchFilters({ onSearch }: SearchFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<SearchFiltersType>({});

  const handleSearch = () => {
    onSearch(searchQuery, filters);
  };

  const handleFilterChange = (key: keyof SearchFiltersType, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Card className="p-6 bg-gradient-to-r from-education-light-blue to-education-light-green shadow-soft">
      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Input
              placeholder="Search for coaching academies or tutors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 text-lg"
            />
          </div>
          <Button 
            onClick={handleSearch} 
            className="h-12 px-6 bg-gradient-to-r from-education-blue to-education-green hover:opacity-90"
          >
            <Search className="h-5 w-5 mr-2" />
            Search
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select onValueChange={(value) => handleFilterChange('subject', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select Subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map(subject => (
                <SelectItem key={subject} value={subject}>{subject}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange('area', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select Area" />
            </SelectTrigger>
            <SelectContent>
              {areas.map(area => (
                <SelectItem key={area} value={area}>{area}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange('type', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Coaching Type" />
            </SelectTrigger>
            <SelectContent>
              {coachingTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => {
            const ranges = {
              "5000-10000": { min: 5000, max: 10000 },
              "10000-20000": { min: 10000, max: 20000 },
              "20000-30000": { min: 20000, max: 30000 },
              "30000+": { min: 30000, max: 50000 }
            };
            handleFilterChange('feeRange', ranges[value as keyof typeof ranges]);
          }}>
            <SelectTrigger>
              <SelectValue placeholder="Fee Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5000-10000">PKR 5,000 - 10,000</SelectItem>
              <SelectItem value="10000-20000">PKR 10,000 - 20,000</SelectItem>
              <SelectItem value="20000-30000">PKR 20,000 - 30,000</SelectItem>
              <SelectItem value="30000+">PKR 30,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}