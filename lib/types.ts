import type { BookingDestination } from "@/lib/travelpayouts";

export type TravelVisibility = "private" | "shared" | "public";

export type PlaceType =
  | "hotel"
  | "restaurant"
  | "attraction"
  | "airport"
  | "station"
  | "shopping"
  | "other";

export type CostCategory =
  | "flight"
  | "hotel"
  | "food"
  | "transportation"
  | "attraction"
  | "shopping"
  | "insurance"
  | "other";

export type CurrencyCode = "CNY" | "EUR" | "GBP" | "JPY" | "THB" | "USD" | (string & {});

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface Money {
  amount: number;
  currency: CurrencyCode;
}

export type RouteTransport = "flight" | "train" | "car" | "walk" | "boat" | "other";

export interface TimestampedRecord {
  createdAt: string;
  updatedAt: string;
}

export interface Trip extends TimestampedRecord {
  id: string;
  userId: string;
  title: string;
  slug: string;
  summary: string;
  country: string;
  city: string;
  startDate: string;
  endDate: string;
  publicDateLabel?: string;
  showEntryDates?: boolean;
  closingNote?: string;
  coverPhotoId: string | null;
  visibility: TravelVisibility;
  series?: string | null;
  seriesAliases?: string[];
  rating: number | null;
  totalCost: Money | null;
  coordinates: GeoPoint | null;
  booking?: BookingDestination;
}

export interface TravelRouteSegment extends TimestampedRecord {
  id: string;
  tripId: string;
  fromLabel: string;
  toLabel: string;
  from: GeoPoint;
  to: GeoPoint;
  transport: RouteTransport;
  note: string | null;
  linkedPlaceId: string | null;
  linkedJournalEntryId: string | null;
  linkedPhotoId: string | null;
  visibility: TravelVisibility;
}

export interface JournalEntry extends TimestampedRecord {
  id: string;
  tripId: string;
  title: string;
  body: string;
  entryDate: string;
  storyPhotoId?: string | null;
  entryKind?: "plan" | "actual" | "public" | "unreviewed";
  voiceNoteUrl?: string | null;
  mood: string | null;
  weatherSummary: string | null;
  aiSummary: string | null;
}

export interface Photo {
  mimeType?: string;
  id: string;
  tripId: string;
  storageKey: string;
  originalFilename: string;
  originalStorageKey?: string | null;
  sourceMomentId?: string;
  sourcePhotoId?: string;
  captureMetadata?: PhotoCaptureMetadata | null;
  caption: string | null;
  takenAt: string | null;
  coordinates: GeoPoint | null;
  cameraMake: string | null;
  cameraModel: string | null;
  createdAt: string;
}

export interface MusicTrack {
  id: string;
  tripId: string;
  title: string;
  audioUrl: string;
  triggerLabel: string;
  volume: number;
  enabled: boolean;
  credit?: string;
  createdAt: string;
}

export interface Place extends TimestampedRecord {
  id: string;
  tripId: string;
  type: PlaceType;
  name: string;
  country: string;
  city: string;
  address: string | null;
  coordinates: GeoPoint | null;
  rating: number | null;
  notes: string | null;
}

export interface Cost {
  id: string;
  tripId: string;
  category: CostCategory;
  amount: number;
  currency: CurrencyCode;
  paidAt: string;
  merchant: string | null;
  notes: string | null;
  createdAt: string;
}

export interface TripDetail extends Trip {
  publishedSnapshot?: Omit<TripDetail, "publishedSnapshot">;
  journalEntries: JournalEntry[];
  photos: Photo[];
  places: Place[];
  travelRoute: TravelRouteSegment[];
  costs: Cost[];
  musicTracks: MusicTrack[];
}

export interface TripListItem {
  id: Trip["id"];
  title: Trip["title"];
  slug: Trip["slug"];
  summary: Trip["summary"];
  country: Trip["country"];
  city: Trip["city"];
  startDate: Trip["startDate"];
  endDate: Trip["endDate"];
  rating: Trip["rating"];
  totalCost: Trip["totalCost"];
  coverPhotoId: Trip["coverPhotoId"];
}

export type CoffeeMood =
  | "focused"
  | "quiet"
  | "social"
  | "reflective"
  | "inspired"
  | "tired"
  | "other";

export interface CoffeePhoto {
  mimeType?: string | null;
  id: string;
  coffeeShopId: string;
  storageKey: string;
  originalFilename: string;
  caption: string | null;
  takenAt: string | null;
  createdAt: string;
}

export interface CoffeeShop extends TimestampedRecord {
  visibility?: "public" | "private";
  journalEntries?: JournalEntry[];
  closingNote?: string;
  publicDateLabel?: string;
  showEntryDates?: boolean;
  coverPhotoId?: string | null;
  publishedSnapshot?: Omit<CoffeeShop, "publishedSnapshot">;
  id: string;
  userId: string;
  name: string;
  slug: string;
  country: string;
  city: string;
  address: string;
  mapUrl: string | null;
  websiteUrl: string | null;
  visitedAt: string;
  coffeeOrdered: string;
  rating: number | null;
  mood: CoffeeMood;
  tags: string[];
  comments: string;
  lifeNote: string;
  linkedTripId: string | null;
  coordinates: GeoPoint | null;
  photos: CoffeePhoto[];
}

export interface CoffeeShopListItem {
  id: CoffeeShop["id"];
  name: CoffeeShop["name"];
  slug: CoffeeShop["slug"];
  country: CoffeeShop["country"];
  city: CoffeeShop["city"];
  address: CoffeeShop["address"];
  visitedAt: CoffeeShop["visitedAt"];
  coffeeOrdered: CoffeeShop["coffeeOrdered"];
  rating: CoffeeShop["rating"];
  mood: CoffeeShop["mood"];
  tags: CoffeeShop["tags"];
  comments: CoffeeShop["comments"];
  lifeNote: CoffeeShop["lifeNote"];
  mapUrl: CoffeeShop["mapUrl"];
  websiteUrl: CoffeeShop["websiteUrl"];
  coverPhoto: CoffeePhoto | null;
  photoCount: number;
}

export type MomentMediaKind = "photo" | "video";

export interface PhotoCaptureMetadata {
  source: "exif";
  localTakenAt: string | null;
  takenAt: string | null;
  offset: string | null;
  coordinates: GeoPoint | null;
}

export interface MomentPhoto {
  id: string;
  momentId: string;
  storageKey: string;
  originalStorageKey: string | null;
  originalFilename: string;
  takenAt: string | null;
  coordinates: GeoPoint | null;
  /** Device location during upload; never a substitute for capture coordinates. */
  uploadCoordinates?: GeoPoint | null;
  /** File modification timestamp supplied by the picker, not verified EXIF. */
  fileModifiedAt?: string | null;
  captureMetadataStatus?: "unknown" | "verified";
  captureMetadata?: PhotoCaptureMetadata | null;
  createdAt: string;
  kind?: MomentMediaKind;
  mimeType?: string | null;
}

export interface TravelMoment {
  id: string;
  createdAt: string;
  time: string | null;
  coordinates: GeoPoint | null;
  place: string[];
  people: string[];
  food: string[];
  scenery: string[];
  topics: string[];
  photos: MomentPhoto[];
  originalAudioUrl: string | null;
  transcript: string | null;
  note: string;
  command: string | null;
  tripId: string | null;
  draft: string;
}

export interface TravelJob {
  id: string;
  createdAt: string;
  command: string;
  draft: string;
  momentIds: string[];
  sourceMomentId: string;
}
