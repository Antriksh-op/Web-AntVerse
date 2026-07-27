export interface ProductOverview {
  title: string;
  description: string;
  targetAudience: string;
}

export interface ProductFeature {
  title: string;
  description: string;
  icon: string; // We'll map string names to Lucide icons dynamically
}

export interface ProductGalleryImage {
  image: string;
  compareImage?: string; // If set, renders a comparison slider instead of a single image
  aspectRatio?: string; // Set custom aspect ratio (e.g. '16/9', '9/16') to prevent cropping
  width?: string; // Set a custom CSS width for the card (e.g. '800px', '350px')
  title: string;
  description: string;
}

export interface ProductHighlight {
  title: string;
  description: string;
  image: string;
  compareImage?: string;
  aspectRatio?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface ProductSpecifications {
  [key: string]: string; // E.g. Platform: "Windows", Engine: "Chromium"
}

export interface ProductRequirement {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
  additional?: string;
}

export interface ProductRequirements {
  minimum: ProductRequirement;
  recommended: ProductRequirement;
}

export interface ProductChangelogEntry {
  version: string;
  date: string;
  type: 'Major' | 'Minor' | 'Patch' | 'Beta';
  changes: string[];
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductRelated {
  name: string;
  description: string;
  image: string;
  link: string;
}

export interface ProductCTA {
  title: string;
  description: string;
  docsUrl?: string;
  releaseNotesUrl?: string;
}

export interface ProductConfig {
  slug: string;
  overview?: ProductOverview;
  features?: ProductFeature[];
  gallery?: ProductGalleryImage[];
  highlights?: ProductHighlight[];
  specifications?: ProductSpecifications;
  requirements?: ProductRequirements;
  changelog?: ProductChangelogEntry[];
  faq?: ProductFAQ[];
  relatedProducts?: ProductRelated[];
  cta?: ProductCTA;
}
