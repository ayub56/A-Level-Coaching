import { CoachingOption } from "@/types/coaching";

export const coachingOptions: CoachingOption[] = [
  {
    id: "1",
    name: "Zahid Home Tuition",
    type: "Home Tutor",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Economics"],
    feePerMonth: { min: 15000, max: 40000 },
    area: "All Areas",
    contact: "+92-XXX-XXXXXXX",
    website: "he.com.pk",
    description: "Experienced home and online A-Level tutoring across all subjects with proven track record.",
    reviews: [
      {
        student: "Ahmed K.",
        rating: 5,
        comment: "Excellent teaching methodology. Helped me achieve A* in Mathematics."
      },
      {
        student: "Fatima S.",
        rating: 4,
        comment: "Very patient and explains concepts clearly."
      }
    ]
  },
  {
    id: "2",
    name: "Karachi Tutors Academy",
    type: "Academy",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    feePerMonth: { min: 8000, max: 15000 },
    area: "Multiple Areas",
    contact: "+92-XXX-XXXXXXX",
    website: "karachitutors.com",
    description: "Affordable A-Level coaching with experienced teachers across Karachi.",
    reviews: [
      {
        student: "Hassan M.",
        rating: 4,
        comment: "Good value for money and quality teaching."
      }
    ]
  },
  {
    id: "3",
    name: "Study Clusters Tutors Academy",
    type: "Home Tutor",
    subjects: ["Mathematics", "Physics", "Economics", "Business Studies"],
    feePerMonth: { min: 10000, max: 20000 },
    area: "Gulshan",
    contact: "+92-XXX-XXXXXXX",
    description: "Personalized home A-Level tutoring with transparent pricing and regular progress updates.",
    reviews: [
      {
        student: "Zainab A.",
        rating: 5,
        comment: "Very professional and transparent about pricing. Great results!"
      }
    ]
  },
  {
    id: "4",
    name: "Topper Tutor Academy",
    type: "Online",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Economics", "Business Studies"],
    feePerMonth: { min: 12000, max: 25000 },
    area: "Online",
    contact: "+92-XXX-XXXXXXX",
    website: "myteachers.pk",
    description: "Expert tutors for all A-Level boards with both home and online tuition options.",
    reviews: [
      {
        student: "Ali R.",
        rating: 4,
        comment: "Online classes are very convenient and interactive."
      }
    ]
  },
  {
    id: "5",
    name: "City Cambridge Tutors Academy",
    type: "Home Tutor",
    subjects: ["Mathematics", "Physics", "Chemistry", "Economics"],
    feePerMonth: { min: 15000, max: 30000 },
    area: "DHA",
    contact: "+92-XXX-XXXXXXX",
    website: "citycambridgetutorsacademy.com",
    description: "Personalized learning plans with regular updates for A-Level home and online tuition.",
    reviews: [
      {
        student: "Ayesha K.",
        rating: 5,
        comment: "Excellent personalized attention and regular feedback to parents."
      }
    ]
  },
  {
    id: "6",
    name: "Peer Tutors",
    type: "Home Tutor",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology"],
    feePerMonth: { min: 5000, max: 12000 },
    area: "North Nazimabad",
    contact: "+92-XXX-XXXXXXX",
    description: "Affordable rates with pre-med student tutors who have excellent reputations.",
    reviews: [
      {
        student: "Omar F.",
        rating: 4,
        comment: "Very affordable and the tutors relate well to students."
      }
    ]
  },
  {
    id: "7",
    name: "GCE Academy",
    type: "Online",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Economics"],
    feePerMonth: { min: 10000, max: 18000 },
    area: "Online",
    contact: "+92-XXX-XXXXXXX",
    description: "Online tutors for A-Levels and other curricula with flexible scheduling.",
    reviews: [
      {
        student: "Hiba M.",
        rating: 4,
        comment: "Flexible timings and good quality online instruction."
      }
    ]
  },
  {
    id: "8",
    name: "Al-Saudia Virtual Academy",
    type: "Online",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Economics", "Business Studies"],
    feePerMonth: { min: 8000, max: 16000 },
    area: "Online",
    contact: "+92-XXX-XXXXXXX",
    website: "onlinetutorpakistan.com",
    description: "Experienced online A-Level tutors supporting multiple international boards.",
    reviews: [
      {
        student: "Saad T.",
        rating: 4,
        comment: "Support for multiple boards is very helpful."
      }
    ]
  }
];

export const subjects = [
  "Mathematics",
  "Physics", 
  "Chemistry",
  "Biology",
  "Economics",
  "Business Studies",
  "Computer Science",
  "Psychology",
  "English Literature"
];

export const areas = [
  "All Areas",
  "Gulshan",
  "DHA", 
  "North Nazimabad",
  "Clifton",
  "PECHS",
  "Bahadurabad",
  "Malir",
  "Korangi",
  "Online"
];

export const coachingTypes = [
  "Academy",
  "Home Tutor", 
  "Online"
];