export const LAPLAND_TRIP_SLUG = "finland-lapland-winter-journal";
export const LAPLAND_TRIP_SLUG_LEGACY = "finland-lapland-winter-journal-2020";
export const LAPLAND_TRIP_SLUG_LEGACY_2019 = "finland-lapland-winter-journal-2019";
export const LAPLAND_JOURNAL_PATH = `/trips/${LAPLAND_TRIP_SLUG}`;

export function isLaplandPublicSlug(slug: string): boolean {
  return slug === LAPLAND_TRIP_SLUG || slug === LAPLAND_TRIP_SLUG_LEGACY || slug === LAPLAND_TRIP_SLUG_LEGACY_2019;
}

export const LAPLAND_COVER_PHOTO = "/travelos/lapland/stills/cover_IMG_3619.jpeg";

// Every outbound booking link is wrapped in a tp.media redirect carrying
// THIS project's marker, so clicks are attributed to Travelos2-63r3 no
// matter which page they start from. (Until 2026-12-27 the band relied on
// the Drive script to rewrite bare brand URLs; the script was bound to a
// different project and the hotel form was never rewritten at all, so the
// Travelpayouts reports recorded zero clicks. Do not ship bare brand URLs.)
export const TRAVELPAYOUTS_MARKER = "750888";
export const TRAVELPAYOUTS_TRS = "550243";
export const TP_MEDIA_URL = "https://tp.media/r";
// Klook program ids, taken from a link the Travelpayouts backend Links
// generator produced for this project on 2026-12-27.
export const KLOOK_CAMPAIGN_ID = "137";
export const KLOOK_PROGRAM_P = "4110";
// Aviasales program ids: p=4114 is the value in Travelpayouts' own Help
// Center Aviasales example; campaign_id=100 matches public tp.media
// Aviasales links, and a link built with both was verified live on
// 2026-12-27 to 302 to aviasales.com with marker=750888 attached.
export const AVIASALES_CAMPAIGN_ID = "100";
export const AVIASALES_PROGRAM_P = "4114";

// Brand search URLs used as tp.media targets.
// Verified by HTTP GET before shipping (2026-08-24):
// - aviasales.com/search with origin_iata/destination_iata/dates → 200
// - klook.com/search/result/?query=Rovaniemi → 200
// Hotellook was delisted from Travelpayouts and its bare form sent clicks
// to a Booking.com aid that is not ours; stays now go through Klook.
export const AVIASALES_SEARCH_URL = "https://www.aviasales.com/search";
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

export const RHINE_TRIP_SLUG = "paris-to-rhine-2013";
export const RHINE_JOURNAL_PATH = `/trips/${RHINE_TRIP_SLUG}`;

export function isRhinePublicSlug(slug: string): boolean {
  return slug === RHINE_TRIP_SLUG;
}

// Rhine journal cover still (the trip's og:image), served by the warehouse
// media endpoint like the Kyushu cover.
export const RHINE_COVER_PHOTO = "/api/trips/media?id=1YGbqkHB8StsinPyBYXEmYWXlVZzBZkbo";

// EconomyBookings short link with this project's marker (Sub ID
// frankfurt-airport-car, cookie 30 days), generated in the Travelpayouts
// backend Links generator on 2026-12-27. Do not regenerate or rewrite it.
export const FRANKFURT_CAR_RENTAL_URL = "https://economybookings.tpx.lu/8HLgFFs4";

const FRANKFURT_BOOKING_BASE = {
  activitiesQuery: "Frankfurt",
  carRentalUrl: FRANKFURT_CAR_RENTAL_URL,
  city: "Frankfurt",
  cityZh: "法蘭克福",
  country: "Germany",
  destinationIata: "FRA",
  extraCity: "Cologne",
  extraIata: "CGN",
  introEn:
    "Fly from Hong Kong (HKG) into Frankfurt (FRA) or Cologne (CGN). Stay in Frankfurt, or up the Rhine at Oberwesel in the castle hotel Burghotel auf Schönburg, then ride the river past Katz and Maus castles and the Lorelei to Rüdesheim and Drosselgasse lane.",
  introZh:
    "從香港（HKG）飛入法蘭克福（FRA）或科隆（CGN）。住宿可住法蘭克福，或沿萊茵河住進奧伯韋瑟爾的古堡旅館 Burghotel auf Schönburg，再搭船經過 Katz、Maus 雙堡與羅蕾萊，到呂德斯海姆逛畫眉鳥巷。",
  originIata: "HKG",
} as const;

/** Next mid-September quote window a stranger would search — the Rhine castle trip's autumn season. */
export function frankfurtQuoteDates(now = new Date()): Pick<BookingDestination, "defaultDepartDate" | "defaultReturnDate"> {
  const lead = utcDate(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 2);
  const year = lead.getUTCFullYear();
  const windowStart = utcDate(year, 8, 12);
  const windowEnd = utcDate(year, 8, 19);

  if (lead < windowStart) {
    return { defaultDepartDate: utcYmd(year, 8, 12), defaultReturnDate: utcYmd(year, 8, 19) };
  }

  if (lead <= windowEnd) {
    return {
      defaultDepartDate: isoUtc(lead),
      defaultReturnDate: isoUtc(utcDate(lead.getUTCFullYear(), lead.getUTCMonth(), lead.getUTCDate() + 7)),
    };
  }

  return { defaultDepartDate: utcYmd(year + 1, 8, 12), defaultReturnDate: utcYmd(year + 1, 8, 19) };
}

export function getFrankfurtBooking(now = new Date()): BookingDestination {
  return {
    ...FRANKFURT_BOOKING_BASE,
    ...frankfurtQuoteDates(now),
  };
}

export const frankfurtBooking: BookingDestination = getFrankfurtBooking();

export function aviasalesSearchUrl(originIata: string, destinationIata: string, departDate: string, returnDate: string) {
  const url = new URL(AVIASALES_SEARCH_URL);
  url.searchParams.set("origin_iata", originIata);
  url.searchParams.set("destination_iata", destinationIata);
  url.searchParams.set("depart_date", departDate);
  url.searchParams.set("return_date", returnDate);
  return url.toString();
}

/** Wrap a brand target URL in this project's tp.media affiliate redirect. */
export function tpMediaUrl(campaignId: string, programP: string, target: string, subId?: string) {
  const url = new URL(TP_MEDIA_URL);
  url.searchParams.set("campaign_id", campaignId);
  url.searchParams.set("marker", TRAVELPAYOUTS_MARKER);
  url.searchParams.set("p", programP);
  if (subId) {
    url.searchParams.set("sub_id", subId);
  }
  url.searchParams.set("trs", TRAVELPAYOUTS_TRS);
  url.searchParams.set("u", target);
  return url.toString();
}

/** Aviasales flight search (route + dates baked into the target) with this project's marker. */
export function aviasalesAffiliateUrl(
  originIata: string,
  destinationIata: string,
  departDate: string,
  returnDate: string,
  subId?: string,
) {
  return tpMediaUrl(
    AVIASALES_CAMPAIGN_ID,
    AVIASALES_PROGRAM_P,
    aviasalesSearchUrl(originIata, destinationIata, departDate, returnDate),
    subId,
  );
}

export function klookActivitiesUrl(query: string) {
  const url = new URL(KLOOK_SEARCH_URL);
  url.searchParams.set("query", query);
  return url.toString();
}

/**
 * Klook's keyword search aimed at lodging. Klook does not expose a public
 * hotel-search URL with check-in/check-out parameters (its /hotels/search
 * and /hotels/list paths 404; checked 2026-12-27), so stays land on the
 * keyword results for "<city> hotels" and visitors pick dates on Klook.
 */
export function klookStaysUrl(city: string) {
  return klookActivitiesUrl(`${city} hotels`);
}

/** Klook stays search with this project's marker. */
export function klookStaysAffiliateUrl(city: string, subId?: string) {
  return tpMediaUrl(KLOOK_CAMPAIGN_ID, KLOOK_PROGRAM_P, klookStaysUrl(city), subId);
}

/** Klook activities search with this project's marker. */
export function klookActivitiesAffiliateUrl(query: string, subId?: string) {
  return tpMediaUrl(KLOOK_CAMPAIGN_ID, KLOOK_PROGRAM_P, klookActivitiesUrl(query), subId);
}

export const drivePageMetadata = {
  description:
    "讀完羅瓦涅米遊記後，搜尋香港出發的航班、羅瓦涅米住宿，以及北極圈活動。 / After the Rovaniemi journal, search flights from Hong Kong, stays in Rovaniemi, and Arctic Circle things to do.",
  title: "出發去拉普蘭 / Go to Lapland — flights, stays, things to do",
};
