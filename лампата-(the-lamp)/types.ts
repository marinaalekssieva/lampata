export type Language = 'en' | 'bg';

export enum Category {
  STARTERS = 'Starters',
  MAINS = 'Mains',
  DESSERTS = 'Desserts',
  DRINKS = 'Cocktails & Wines'
}

export interface LocalizedString {
  en: string;
  bg: string;
}

export interface MenuItem {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  price: number; // Stored in BGN
  category: Category;
  highlight?: boolean;
  allergens?: LocalizedString[]; // Translated allergen names
}

export interface Location {
  id: string;
  name: string; // Names usually stay the same or transliterated, sticking to English/Latin for specificity in this iteration unless requested, but can be localized.
  address: string;
  phone: string;
  coordinates: { lat: number; lng: number };
}

export interface BookingFormData {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  locationId: string;
}