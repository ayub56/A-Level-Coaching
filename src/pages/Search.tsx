import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { SearchFilters } from "@/components/SearchFilters";
import { CoachingCard } from "@/components/CoachingCard";
import { CoachingProfile } from "@/components/CoachingProfile";
import { coachingOptions } from "@/data/coachingData";
import { CoachingOption, SearchFilters as SearchFiltersType } from "@/types/coaching";
import { GraduationCap } from "lucide-react";

const Search = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchResults, setSearchResults] = useState<CoachingOption[]>(coachingOptions);
  const [selectedCoaching, setSelectedCoaching] = useState<CoachingOption | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (query: string, filters: SearchFiltersType) => {
    let filtered = coachingOptions;

    // Filter by search query
    if (query.trim()) {
      filtered = filtered.filter(coaching =>
        coaching.name.toLowerCase().includes(query.toLowerCase()) ||
        coaching.description?.toLowerCase().includes(query.toLowerCase()) ||
        coaching.subjects.some(subject => 
          subject.toLowerCase().includes(query.toLowerCase())
        )
      );
    }

    // Filter by subject
    if (filters.subject) {
      filtered = filtered.filter(coaching =>
        coaching.subjects.includes(filters.subject!)
      );
    }

    // Filter by area
    if (filters.area && filters.area !== "All Areas") {
      filtered = filtered.filter(coaching =>
        coaching.area === filters.area || coaching.area === "All Areas"
      );
    }

    // Filter by type
    if (filters.type) {
      filtered = filtered.filter(coaching =>
        coaching.type === filters.type
      );
    }

    // Filter by fee range
    if (filters.feeRange) {
      filtered = filtered.filter(coaching =>
        coaching.feePerMonth.min <= filters.feeRange!.max &&
        coaching.feePerMonth.max >= filters.feeRange!.min
      );
    }

    setSearchResults(filtered);
    setHasSearched(true);
  };

  const handleViewDetails = (id: string) => {
    const coaching = coachingOptions.find(c => c.id === id);
    if (coaching) {
      setSelectedCoaching(coaching);
    }
  };

  const handleBack = () => {
    setSelectedCoaching(null);
  };

  if (selectedCoaching) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <CoachingProfile coaching={selectedCoaching} onBack={handleBack} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Search Header */}
      <header className="bg-gradient-to-r from-education-blue to-education-green text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Search A-Level Coaching</h1>
          <p className="text-white/90">Find the perfect tutor or academy for your A-Level studies</p>
        </div>
      </header>

      {/* Search Filters */}
      <section className="py-6 bg-gradient-to-b from-education-light-blue to-white">
        <div className="container mx-auto px-4">
          <SearchFilters onSearch={handleSearch} />
        </div>
      </section>

      {/* Results */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">
              {hasSearched ? `Search Results (${searchResults.length})` : 'All Coaching Options'}
            </h2>
            <p className="text-muted-foreground">
              {hasSearched 
                ? `Found ${searchResults.length} coaching options matching your criteria`
                : 'Browse all available A-Level coaching academies and tutors'
              }
            </p>
          </div>
          
          {searchResults.length === 0 ? (
            <div className="text-center py-12">
              <GraduationCap className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No results found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or browse all available options.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map(coaching => (
                <CoachingCard
                  key={coaching.id}
                  coaching={coaching}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Search;