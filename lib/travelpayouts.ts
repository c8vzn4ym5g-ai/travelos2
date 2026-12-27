export const LAPLAND_TRIP_SLUG = "finland-lapland-winter-journal";
export const LAPLAND_TRIP_SLUG_LEGACY = "finland-lapland-winter-journal-2020";
export const LAPLAND_TRIP_SLUG_LEGACY_2019 = "finland-lapland-winter-journal-2019";
export const LAPLAND_JOURNAL_PATH = `/trips/${LAPLAND_TRIP_SLUG}`;

export function isLaplandPublicSlug(slug: string): boolean {
  return slug === LAPLAND_TRIP_SLUG || slug === LAPLAND_TRIP_SLUG_LEGACY || slug === LAPLAND_TRIP_SLUG_LEGACY_2019;
}

export const LAPLAND_COVER_PHOTO = "/travelos/lapland/stills/cover_IMG_3619.jpeg";

// Ordinary brand search URLs. Drive rewrites these on public pages.
// Verified by HTTP GET before shipping (2026-08-24):
// - aviasales.com/search with origin_iata/destination_iata/dates → 200
// - search.hotellook.com/?destination=Rovaniemi → live Hotellook search
//   (hotellook.com / www.hotellook.com fail TLS from this host)
// - klook.com/search/result/?query=Rovaniemi → 200
export const AVIASALES_SEARCH_URL = "https://www.aviasales.com/search";
export const HOTELLOOK_SEARCH_URL = "https://search.hotellook.com/";
export const KLOOK_SEARCH_URL = "https://www.klook.com/search/result/";

export type BookingDestination = {
  activitiesQuery: string;
  carRentalUrl?: string;
  city: string;
  cityZh: string;
  country: string;
  defaultDepartDate: string;
  defaultReturnDate: string;
  destinationIata: string;
  extraCity: string;
  extraIata: string;
  introEn: string;
  introZh: string;
  originIata: string;
};

const LAPLAND_BOOKING_BASE = {
  activitiesQuery: "Rovaniemi",
  city: "Rovaniemi",
  cityZh: "羅瓦涅米",
  country: "Finland",
  destinationIata: "RVN",
  extraCity: "Helsinki",
  extraIata: "HEL",
  introEn:
    "Fly from Hong Kong (HKG) into Rovaniemi (RVN) or Helsinki (HEL). Stay in Rovaniemi for Santa Claus Village and Arctic Circle day trips.",
  introZh: "從香港（HKG）飛入羅瓦涅米（RVN）或赫爾辛基（HEL）。住宿以羅瓦涅米為底，方便聖誕老人村與北極圈日間行程。",
  originIata: "HKG",
} as const;

function utcYmd(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function utcDate(year: number, monthIndex: number, day: number): Date {
  return new Date(Date.UTC(year, monthIndex, day));
}

function isoUtc(date: Date): string {
  return utcYmd(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/** Next December quote week a stranger would search — not the 2019 itinerary, not a leftover January 2027 week. */
export function laplandQuoteDates(now = new Date()): Pick<BookingDestination, "defaultDepartDate" | "defaultReturnDate"> {
  const lead = utcDate(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 2);
  const year = lead.getUTCFullYear();

  if (lead.getUTCMonth() === 11) {
    if (lead.getUTCDate() <= 18) {
      return { defaultDepartDate: utcYmd(year, 11, 18), defaultReturnDate: utcYmd(year, 11, 25) };
    }

    return {
      defaultDepartDate: isoUtc(lead),
      defaultReturnDate: isoUtc(utcDate(lead.getUTCFullYear(), lead.getUTCMonth(), lead.getUTCDate() + 7)),
    };
  }

  return { defaultDepartDate: utcYmd(year, 11, 18), defaultReturnDate: utcYmd(year, 11, 25) };
}

export function getLaplandBooking(now = new Date()): BookingDestination {
  return {
    ...LAPLAND_BOOKING_BASE,
    ...laplandQuoteDates(now),
  };
}

export const laplandBooking: BookingDestination = getLaplandBooking();

export const KYUSHU_TRIP_SLUG = "kyushu-family-fukuoka-oguni-aso-2026";
export const KYUSHU_JOURNAL_PATH = `/trips/${KYUSHU_TRIP_SLUG}`;

export function isKyushuPublicSlug(slug: string): boolean {
  return slug === KYUSHU_TRIP_SLUG;
}

// Kyushu cover still, served by the warehouse media endpoint (same photo the
// journal page uses as its og:image).
export const KYUSHU_COVER_PHOTO = "/api/trips/media?id=13YzrO-8NW7G4OwYIuxL1gM53t7qEM4ao";
// Owner's pre-trip Kyushu route plan, stored in the Drive warehouse and
// served by the same media endpoint as every other journal photo.
export const KYUSHU_ROUTE_MAP_IMAGE = "/api/trips/media?id=1mMEGa6RqtlknfcZMzh02CY5NCpq-W0I7";

// EconomyBookings short link with this project's marker (Sub ID
// kyushu-fukuoka-car, cookie 30 days), generated in the Travelpayouts backend
// Links generator on 2026-12-27.
export const KYUSHU_CAR_RENTAL_URL = "https://economybookings.tpx.lu/TOjl96uQ";

const KYUSHU_BOOKING_BASE = {
  activitiesQuery: "Fukuoka",
  carRentalUrl: KYUSHU_CAR_RENTAL_URL,
  city: "Fukuoka",
  cityZh: "福岡",
  country: "Japan",
  destinationIata: "FUK",
  extraCity: "Kumamoto",
  extraIata: "KMJ",
  introEn:
    "Fly from Hong Kong (HKG) into Fukuoka (FUK) or Kumamoto (KMJ). Base in Tenjin, Fukuoka — Solaria Nishitetsu Hotel Fukuoka, THE GATE HOTEL Fukuoka — then continue to Kai Yufuin, Umehibiki in Okubungo, and Flügel Kuju.",
  introZh:
    "從香港（HKG）飛入福岡（FUK）或熊本（KMJ）。住宿以福岡天神為底——Solaria 西鉄ホテル福岡、THE GATE HOTEL 福岡——再接由布院的界 由布院、奧日田溫泉梅響與久住高原的 Flügel 久住。",
  originIata: "HKG",
} as const;

/** Next late-August quote window a stranger would search — the Kyushu family's 8/30 → 9/6 season. */
export function kyushuQuoteDates(now = new Date()): Pick<BookingDestination, "defaultDepartDate" | "defaultReturnDate"> {
  const lead = utcDate(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 2);
  const year = lead.getUTCFullYear();
  const windowStart = utcDate(year, 7, 30);
  const windowEnd = utcDate(year, 8, 6);

  if (lead < windowStart) {
    return { defaultDepartDate: utcYmd(year, 7, 30), defaultReturnDate: utcYmd(year, 8, 6) };
  }

  if (lead <= windowEnd) {
    return {
      defaultDepartDate: isoUtc(lead),
      defaultReturnDate: isoUtc(utcDate(lead.getUTCFullYear(), lead.getUTCMonth(), lead.getUTCDate() + 7)),
    };
  }

  return { defaultDepartDate: utcYmd(year + 1, 7, 30), defaultReturnDate: utcYmd(year + 1, 8, 6) };
}

export function getKyushuBooking(now = new Date()): BookingDestination {
  return {
    ...KYUSHU_BOOKING_BASE,
    ...kyushuQuoteDates(now),
  };
}

export const kyushuBooking: BookingDestination = getKyushuBooking();

export function aviasalesSearchUrl(originIata: string, destinationIata: string, departDate: string, returnDate: string) {
  const url = new URL(AVIASALES_SEARCH_URL);
  url.searchParams.set("origin_iata", originIata);
  url.searchParams.set("destination_iata", destinationIata);
  url.searchParams.set("depart_date", departDate);
  url.searchParams.set("return_date", returnDate);
  return url.toString();
}

export function hotellookSearchUrl(city: string, checkIn?: string, checkOut?: string) {
  const url = new URL(HOTELLOOK_SEARCH_URL);
  url.searchParams.set("destination", city);
  if (checkIn) {
    url.searchParams.set("checkIn", checkIn);
  }
  if (checkOut) {
    url.searchParams.set("checkOut", checkOut);
  }
  return url.toString();
}

export function klookActivitiesUrl(query: string) {
  const url = new URL(KLOOK_SEARCH_URL);
  url.searchParams.set("query", query);
  return url.toString();
}

export const drivePageMetadata = {
  description:
    "讀完羅瓦涅米遊記後，搜尋香港出發的航班、羅瓦涅米住宿，以及北極圈活動。 / After the Rovaniemi journal, search flights from Hong Kong, stays in Rovaniemi, and Arctic Circle things to do.",
  title: "出發去拉普蘭 / Go to Lapland — flights, stays, things to do",
};
