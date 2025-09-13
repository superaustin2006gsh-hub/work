
export interface ServicePackage {
  name: string;
  price: string;
  description: string;
  features: string[];
  imageUrl: string;
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
