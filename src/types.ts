export interface Testimonial {
  id: string;
  name: string;
  age: number;
  city: string;
  rating: number;
  text: string;
  verified: boolean;
  avatarColor: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Ingredient {
  id: string;
  nameEnglish: string;
  nameHindi: string;
  description: string;
  iconType: "saffron" | "shilajit" | "ashwagandha" | "musli" | "gokshura";
  benefits: string[];
}

export interface Problem {
  id: string;
  titleHindi: string;
  titleEnglish: string;
  description: string;
  iconName: string;
  emotionCode: string;
}

export interface Benefit {
  id: string;
  titleHindi: string;
  titleEnglish: string;
  description: string;
  iconName?: string;
}
