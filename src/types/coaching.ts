export interface CoachingOption {
  id: string;
  name: string;
  type: "Academy" | "Home Tutor" | "Online";
  subjects: string[];
  feePerMonth: {
    min: number;
    max: number;
  };
  area: string;
  contact: string;
  website?: string;
  description?: string;
  reviews: {
    student: string;
    rating: number;
    comment: string;
  }[];
}

export interface SearchFilters {
  subject?: string;
  area?: string;
  feeRange?: {
    min: number;
    max: number;
  };
  type?: string;
}