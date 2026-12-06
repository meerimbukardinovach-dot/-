export type Language = 'en' | 'ru' | 'kg';

export interface LocalizedText {
  en: string;
  ru: string;
  kg: string;
}

export interface LocalizedList {
  en: string[];
  ru: string[];
  kg: string[];
}

export interface GuideProfile {
  fullName: string;
  photoUrl: string;
  headline: LocalizedText;
  bio: LocalizedText;
  experience: LocalizedText;
  spokenLanguages: LocalizedList;
  expertise: LocalizedList;
}

export interface DestinationHighlight {
  id: string;
  name: LocalizedText;
  summary: LocalizedText;
}

export interface DestinationItem {
  id: string;
  slug: 'karakol-ski-base' | 'ala-too-resort' | 'issyk-kul-nature-tours';
  title: LocalizedText;
  subtitle: LocalizedText;
  heroImage: string;
  seasonTag: LocalizedText;
  description: LocalizedText;
  resortOrRegionInfo: LocalizedText;
  excursions: LocalizedList;
  transportArrangement: LocalizedText;
  accommodationNote: LocalizedText;
  duration: LocalizedText;
  price: LocalizedText;
  highlights: DestinationHighlight[];
}

export interface TourPackage {
  id: string;
  destinationSlug: 'karakol-ski-base' | 'ala-too-resort' | 'issyk-kul-nature-tours';
  title: LocalizedText;
  summary: LocalizedText;
  duration: LocalizedText;
  price: LocalizedText;
  imageUrl: string;
  season: LocalizedText;
  includedServices: LocalizedList;
  transportDisclosure: LocalizedText;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: 'lake' | 'mountains' | 'resorts' | 'culture' | 'winter' | 'summer';
  caption: LocalizedText;
  location: LocalizedText;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  country: string;
  rating: number;
  review: string;
  photoUrl?: string;
  authorized: boolean;
  createdAt: string;
}

export interface ContactSettings {
  brandName: string;
  whatsappNumber: string;
  whatsappLink: string;
  serviceArea: LocalizedText;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
}

export interface SiteContent {
  guide: GuideProfile;
  contact: ContactSettings;
  destinations: DestinationItem[];
  tours: TourPackage[];
  gallery: GalleryItem[];
  reviews: CustomerReview[];
  updatedAt: string;
}

export interface BookingRequest {
  id: string;
  fullName: string;
  country: string;
  whatsappNumber: string;
  email: string;
  arrivalDate: string;
  departureDate: string;
  guestsCount: number;
  pickupLocation: string;
  destination: string;
  accommodationNeeds: string;
  transportationNeeds: string;
  preferredLanguage: string;
  message: string;
  websiteLanguage: Language;
  status: 'pending_guide_confirmation';
  paymentStatus?: 'unpaid' | 'deposit_paid';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  emailOrWhatsapp: string;
  subject: string;
  message: string;
  websiteLanguage: Language;
  createdAt: string;
}
