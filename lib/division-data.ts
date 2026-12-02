export interface EventGalleryItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  eventType: string;
}

export interface SocialWorkInitiative {
  id: string;
  title: string;
  summary: string;
}

export interface SocialWorkGalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export const EVENT_GALLERY: EventGalleryItem[] = [];
export const SOCIAL_WORK_INITIATIVES: SocialWorkInitiative[] = [];
export const SOCIAL_WORK_GALLERY: SocialWorkGalleryItem[] = [];
