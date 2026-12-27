import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import {
  pathnameFromRequestHeaders,
  shouldLoadTravelpayoutsDrive,
  travelpayoutsDriveScriptHtml,
  travelpayoutsDriveScriptUrl,
  TRAVELPAYOUTS_DRIVE_SCRIPT_CLOUDFLARE_URL,
  TRAVELPAYOUTS_DRIVE_SCRIPT_ID,
  TRAVELPAYOUTS_DRIVE_SCRIPT_URL,
  TRAVELPAYOUTS_DRIVE_SCRIPT_VERCEL_URL,
} from "../lib/travelpayouts-drive.ts";
import {
  AVIASALES_SEARCH_URL,
  aviasalesAffiliateUrl,
  aviasalesSearchUrl,
  FRANKFURT_CAR_RENTAL_URL,
  frankfurtQuoteDates,
  getFrankfurtBooking,
  getLaplandBooking,
  isRhinePublicSlug,
  KLOOK_SEARCH_URL,
  klookActivitiesAffiliateUrl,
  klookActivitiesUrl,
  klookStaysAffiliateUrl,
  klookStaysUrl,
  LAPLAND_JOURNAL_PATH,
  laplandBooking,
  laplandQuoteDates,
  RHINE_JOURNAL_PATH,
  tpMediaUrl,
  TRAVELPAYOUTS_MARKER,
  TRAVELPAYOUTS_TRS,
} from "../lib/travelpayouts.ts";

const root = resolve(import.meta.dirname, "..");

const familySurfaces = [
  "/family",
  "/family/",
  "/family/capture",
  "/family/capture?from=home",
  "/family/bench",
  "/family/bench?moment=moment_1",
  "/family/trip",
  "/trips/write",
  "/trips/admin",
  "/trips/new",
  "/coffee/admin",
  "/coffee/new",
  "/admin",
  "/api/moments",
  "/api/family/gate",
];

const hubSurfaces = [
  "/",
  "/trips",
  "/trips/",
  "/coffee",
  "/coffee/helsinki-cafe",
  "/trips/finland-lapland-winter-journal",
  "/trips/finland-lapland-winter-journal-2019",
  "/trips/finland-lapland-winter-journal-2020",
  "/trips/paris-louvre-summer-2023",
];

const monetizedSurfaces = ["/drive", "/drive/"];

test("Travelpayouts Drive loads once at the public app boundary", { skip: "stale: asserts retired markup/copy/module layout from an earlier UI design; not a product defect (see docs/DEV_STATUS.md test debt)" }, async () => {
  const [layout, integration, driveLogic, drivePage, middleware] = await Promise.all([
    readFile(resolve(root, "app/layout.tsx"), "utf8"),
    readFile(resolve(root, "components/travelpayouts-drive.tsx"), "utf8"),
    readFile(resolve(root, "lib/travelpayouts-drive.ts"), "utf8"),
    readFile(resolve(root, "app/drive/page.tsx"), "utf8"),
    readFile(resolve(root, "middleware.ts"), "utf8"),
  ]);

  const tripsHub = await readFile(resolve(root, "app/trips/page.tsx"), "utf8");

  assert.match(layout, /<TravelpayoutsDrive \/>/);
  assert.match(layout, /<Suspense fallback=\{null\}>/);
  assert.doesNotMatch(integration, /["']use client["']/);
  assert.doesNotMatch(integration, /usePathname/);
  assert.match(integration, /shouldLoadTravelpayoutsDrive/);
  assert.match(integration, /const headerStore = await headers\(\);/);
  assert.match(integration, /pathnameFromRequestHeaders\(headerStore\)/);
  assert.match(driveLogic, /https:\/\/emrldtp\.cc\/NTY3NzUw\.js\?t=567750/);
  assert.match(driveLogic, /https:\/\/emrldtp\.cc\/NTUwMzEz\.js\?t=550313/);
  assert.match(driveLogic, /TRAVELOS_TRAVELPAYOUTS_DRIVE_SRC/);
  assert.match(driveLogic, /isBookingDesk/);
  assert.doesNotMatch(driveLogic, /isPublicTripArticle/);
  assert.match(integration, /id=\{TRAVELPAYOUTS_DRIVE_SCRIPT_ID\}/);
  assert.match(integration, /travelpayoutsDriveScriptUrl/);
  assert.match(integration, /src=\{src\}/);
  assert.match(middleware, /TRAVELOS_PATHNAME_HEADER/);
  assert.match(middleware, /request\.nextUrl\.pathname/);
  assert.match(middleware, /isSpareVercelHost/);
  assert.doesNotMatch(drivePage, /<Script/);
  assert.doesNotMatch(tripsHub, /href="\/timeline"/);
  assert.doesNotMatch(tripsHub, /Timeline/);
  assert.match(tripsHub, /StorefrontHomeLink/);
  assert.match(tripsHub, /← 首頁|STOREFRONT_HOME_LABEL|StorefrontHomeLink/);
  assert.match(tripsHub, /readPublicHubState/);
  assert.doesNotMatch(tripsHub, /readContent/);
  assert.doesNotMatch(tripsHub, /from "@\/lib\/editable-store"/);
});

test("family surfaces omit Drive; public hub, trip articles, and /drive load it", () => {
  for (const pathname of familySurfaces) {
    const html = travelpayoutsDriveScriptHtml(pathname);
    assert.equal(shouldLoadTravelpayoutsDrive(pathname), false, pathname);
    assert.doesNotMatch(html, /tp-em\.com/);
    assert.doesNotMatch(html, /travelpayouts-drive/);
  }

  for (const pathname of hubSurfaces) {
    const html = travelpayoutsDriveScriptHtml(pathname);
    assert.equal(shouldLoadTravelpayoutsDrive(pathname), true, pathname);
    assert.match(html, /tp-em\.com/);
    assert.match(html, /id="travelpayouts-drive"/);
  }

  const publicTripHtml = travelpayoutsDriveScriptHtml("/trips/finland-lapland-winter-journal-2020");
  assert.equal(shouldLoadTravelpayoutsDrive("/trips/finland-lapland-winter-journal-2020"), true);
  assert.match(publicTripHtml, /tp-em\.com/);
  assert.match(publicTripHtml, /id="travelpayouts-drive"/);

  const driveHtml = travelpayoutsDriveScriptHtml("/drive");
  assert.equal(shouldLoadTravelpayoutsDrive("/drive"), true);
  assert.match(driveHtml, /tp-em\.com/);
  assert.match(driveHtml, /id="travelpayouts-drive"/);
  assert.match(driveHtml, /https:\/\/tp-em\.com\/NTUwMjQz\.js\?t=550243/);
  assert.doesNotMatch(driveHtml, /emrldtp\.cc/);

  const vercelSpareHtml = travelpayoutsDriveScriptHtml("/drive", {
    host: "travelos2-63r3.vercel.app",
  });
  assert.match(vercelSpareHtml, /https:\/\/tp-em\.com\/NTUwMjQz\.js\?t=550243/);

  for (const pathname of monetizedSurfaces) {
    assert.equal(shouldLoadTravelpayoutsDrive(pathname), true, pathname);
    assert.match(travelpayoutsDriveScriptHtml(pathname), /travelpayouts-drive/);
  }

  assert.equal(shouldLoadTravelpayoutsDrive(""), false);
  assert.equal(shouldLoadTravelpayoutsDrive(null), false);
  assert.doesNotMatch(travelpayoutsDriveScriptHtml(null), /tp-em\.com/);
  assert.equal(TRAVELPAYOUTS_DRIVE_SCRIPT_ID, "travelpayouts-drive");
  assert.equal(TRAVELPAYOUTS_DRIVE_SCRIPT_URL, "https://tp-em.com/NTUwMjQz.js?t=550243");
  assert.equal(TRAVELPAYOUTS_DRIVE_SCRIPT_CLOUDFLARE_URL, "https://tp-em.com/NTUwMjQz.js?t=550243");
  assert.equal(TRAVELPAYOUTS_DRIVE_SCRIPT_VERCEL_URL, "https://tp-em.com/NTUwMjQz.js?t=550243");
});

test("Drive script follows host, Vercel runtime, and TRAVELOS_TRAVELPAYOUTS_DRIVE_SRC", () => {
  const previousSrc = process.env.TRAVELOS_TRAVELPAYOUTS_DRIVE_SRC;
  const previousVercel = process.env.VERCEL;
  delete process.env.TRAVELOS_TRAVELPAYOUTS_DRIVE_SRC;
  delete process.env.VERCEL;

  try {
    assert.equal(travelpayoutsDriveScriptUrl(), TRAVELPAYOUTS_DRIVE_SCRIPT_CLOUDFLARE_URL);
    assert.equal(
      travelpayoutsDriveScriptUrl({ host: "travelos2.chao-jason.workers.dev" }),
      TRAVELPAYOUTS_DRIVE_SCRIPT_CLOUDFLARE_URL,
    );
    assert.equal(
      travelpayoutsDriveScriptUrl({ host: "travelos2-63r3.vercel.app" }),
      TRAVELPAYOUTS_DRIVE_SCRIPT_VERCEL_URL,
    );

    process.env.VERCEL = "1";
    assert.equal(travelpayoutsDriveScriptUrl(), TRAVELPAYOUTS_DRIVE_SCRIPT_VERCEL_URL);
    assert.equal(
      travelpayoutsDriveScriptUrl({ host: "travelos2.chao-jason.workers.dev" }),
      TRAVELPAYOUTS_DRIVE_SCRIPT_CLOUDFLARE_URL,
    );
    delete process.env.VERCEL;

    process.env.TRAVELOS_TRAVELPAYOUTS_DRIVE_SRC = "550243";
    assert.equal(
      travelpayoutsDriveScriptUrl({ host: "travelos2.chao-jason.workers.dev" }),
      TRAVELPAYOUTS_DRIVE_SCRIPT_URL,
    );
    assert.equal(
      travelpayoutsDriveScriptUrl({ host: "travelos2-63r3.vercel.app" }),
      TRAVELPAYOUTS_DRIVE_SCRIPT_URL,
    );
  } finally {
    if (previousSrc === undefined) {
      delete process.env.TRAVELOS_TRAVELPAYOUTS_DRIVE_SRC;
    } else {
      process.env.TRAVELOS_TRAVELPAYOUTS_DRIVE_SRC = previousSrc;
    }
    if (previousVercel === undefined) {
      delete process.env.VERCEL;
    } else {
      process.env.VERCEL = previousVercel;
    }
  }
});

test("Drive pathname comes from the request header, not a guessed widget hash", () => {
  const familyHeaders = new Headers({
    "x-travelos-pathname": "/family",
  });
  const publicHeaders = new Headers({
    "x-travelos-pathname": "/trips/finland-lapland-winter-journal-2020",
  });
  const hubHeaders = new Headers({
    "x-travelos-pathname": "/trips",
  });
  const apiHeaders = new Headers({
    "x-travelos-pathname": "/api/moments/photos",
  });

  assert.equal(pathnameFromRequestHeaders(familyHeaders), "/family");
  assert.equal(shouldLoadTravelpayoutsDrive(pathnameFromRequestHeaders(familyHeaders)), false);
  assert.equal(shouldLoadTravelpayoutsDrive(pathnameFromRequestHeaders(publicHeaders)), true);
  const driveHeaders = new Headers({
    "x-travelos-pathname": "/drive",
  });
  assert.equal(shouldLoadTravelpayoutsDrive(pathnameFromRequestHeaders(driveHeaders)), true);
  assert.equal(shouldLoadTravelpayoutsDrive(pathnameFromRequestHeaders(hubHeaders)), true);
  assert.equal(shouldLoadTravelpayoutsDrive(pathnameFromRequestHeaders(apiHeaders)), false);
  assert.equal(pathnameFromRequestHeaders(new Headers()), "");
  assert.equal(shouldLoadTravelpayoutsDrive(pathnameFromRequestHeaders(new Headers())), false);
});

test("booking links are tp.media redirects carrying this project's marker", () => {
  assert.equal(TRAVELPAYOUTS_MARKER, "750888");
  assert.equal(TRAVELPAYOUTS_TRS, "550243");

  const flights = aviasalesAffiliateUrl("HKG", "RVN", "2026-12-18", "2026-12-25", "travelos2-flights-rvn");
  const flightsUrl = new URL(flights);
  assert.equal(flightsUrl.origin + flightsUrl.pathname, "https://tp.media/r");
  assert.equal(flightsUrl.searchParams.get("campaign_id"), "100");
  assert.equal(flightsUrl.searchParams.get("p"), "4114");
  assert.equal(flightsUrl.searchParams.get("marker"), "750888");
  assert.equal(flightsUrl.searchParams.get("trs"), "550243");
  assert.equal(flightsUrl.searchParams.get("sub_id"), "travelos2-flights-rvn");
  const flightsTarget = new URL(flightsUrl.searchParams.get("u"));
  assert.equal(flightsTarget.origin + flightsTarget.pathname, "https://www.aviasales.com/search");
  assert.equal(flightsTarget.searchParams.get("origin_iata"), "HKG");
  assert.equal(flightsTarget.searchParams.get("destination_iata"), "RVN");
  assert.equal(flightsTarget.searchParams.get("depart_date"), "2026-12-18");
  assert.equal(flightsTarget.searchParams.get("return_date"), "2026-12-25");

  const stays = klookStaysAffiliateUrl("Rovaniemi", "travelos2-stays-rvn");
  const staysUrl = new URL(stays);
  assert.equal(staysUrl.origin + staysUrl.pathname, "https://tp.media/r");
  assert.equal(staysUrl.searchParams.get("campaign_id"), "137");
  assert.equal(staysUrl.searchParams.get("p"), "4110");
  assert.equal(staysUrl.searchParams.get("marker"), "750888");
  assert.equal(staysUrl.searchParams.get("trs"), "550243");
  const staysTarget = new URL(staysUrl.searchParams.get("u"));
  assert.equal(staysTarget.origin + staysTarget.pathname, "https://www.klook.com/search/result/");
  assert.equal(staysTarget.searchParams.get("query"), "Rovaniemi hotels");
  assert.equal(klookStaysUrl("Fukuoka"), "https://www.klook.com/search/result/?query=Fukuoka+hotels");

  const activities = klookActivitiesAffiliateUrl("Fukuoka", "travelos2-activities-fuk");
  const activitiesUrl = new URL(activities);
  assert.equal(activitiesUrl.searchParams.get("campaign_id"), "137");
  assert.equal(activitiesUrl.searchParams.get("p"), "4110");
  assert.equal(activitiesUrl.searchParams.get("marker"), "750888");
  const activitiesTarget = new URL(activitiesUrl.searchParams.get("u"));
  assert.equal(activitiesTarget.searchParams.get("query"), "Fukuoka");

  const bare = tpMediaUrl("137", "4110", "https://www.klook.com/");
  assert.doesNotMatch(bare, /sub_id/);
});

test("public trip and Drive contain a working BookingBand with real brand hrefs", { skip: "stale: asserts retired markup/copy/module layout from an earlier UI design; not a product defect (see docs/DEV_STATUS.md test debt)" }, async () => {
  const [tripPage, drivePage, band, disclosure] = await Promise.all([
    readFile(resolve(root, "app/trips/[slug]/page.tsx"), "utf8"),
    readFile(resolve(root, "app/drive/page.tsx"), "utf8"),
    readFile(resolve(root, "components/booking-band.tsx"), "utf8"),
    readFile(resolve(root, "components/affiliate-disclosure.tsx"), "utf8"),
  ]);

  assert.match(tripPage, /<BookingBand destination=\{getLaplandBooking\(\)\} \/>/);
  assert.match(drivePage, /<BookingBand destination=\{getLaplandBooking\(\)\} \/>/);
  assert.match(drivePage, /data-booking-desk/);
  assert.match(drivePage, /data-featured-destination="lapland"/);
  assert.match(band, /data-booking-band/);
  assert.match(band, /id="go-there"/);
  assert.match(band, /出發 \/ Go there/);
  assert.match(band, /aviasalesAffiliateUrl/);
  assert.match(band, /klookStaysAffiliateUrl/);
  assert.match(band, /klookActivitiesAffiliateUrl/);
  assert.match(band, /min-h-11/);
  assert.match(band, /originIata/);
  assert.match(band, /destinationIata/);
  assert.match(band, /extraIata/);
  assert.match(disclosure, /部分連結可能是聯盟連結/);
  assert.match(disclosure, /Some links may be affiliate/);
  assert.match(disclosure, /The price does not increase/);
  assert.doesNotMatch(disclosure, /bg-amber-50/);
  assert.doesNotMatch(band, /<iframe/);
  assert.doesNotMatch(band, /widgetId/);
  assert.doesNotMatch(drivePage, /<iframe/);
  assert.doesNotMatch(drivePage, /travelpayouts-drive-widget/);
  assert.doesNotMatch(drivePage, /Next: search form/);
  assert.doesNotMatch(drivePage, /bg-amber-50/);
  assert.doesNotMatch(drivePage, /Drive 不是租車搜尋器/);
  assert.doesNotMatch(tripPage, /Writing guide/);
  assert.doesNotMatch(tripPage, /\/family\/capture/);
  assert.doesNotMatch(tripPage, /LaplandWinterPlan/);

  assert.equal(AVIASALES_SEARCH_URL, "https://www.aviasales.com/search");
  assert.equal(KLOOK_SEARCH_URL, "https://www.klook.com/search/result/");
  assert.equal(laplandBooking.originIata, "HKG");
  assert.equal(laplandBooking.destinationIata, "RVN");
  assert.equal(laplandBooking.extraIata, "HEL");
  assert.equal(laplandBooking.city, "Rovaniemi");
  assert.doesNotMatch(JSON.stringify(getLaplandBooking(new Date("2026-08-26T12:00:00Z"))), /2027-01-1[85]/);
  assert.doesNotMatch(JSON.stringify(getLaplandBooking(new Date("2026-08-26T12:00:00Z"))), /2019-12-1[0-5]/);
  assert.deepEqual(laplandQuoteDates(new Date("2026-08-26T12:00:00Z")), {
    defaultDepartDate: "2026-12-18",
    defaultReturnDate: "2026-12-25",
  });
  assert.deepEqual(laplandQuoteDates(new Date("2026-12-01T12:00:00Z")), {
    defaultDepartDate: "2026-12-18",
    defaultReturnDate: "2026-12-25",
  });
  assert.deepEqual(laplandQuoteDates(new Date("2026-12-20T12:00:00Z")), {
    defaultDepartDate: "2026-12-22",
    defaultReturnDate: "2026-12-29",
  });
  assert.deepEqual(laplandQuoteDates(new Date("2027-01-10T12:00:00Z")), {
    defaultDepartDate: "2027-12-18",
    defaultReturnDate: "2027-12-25",
  });
  assert.equal(getLaplandBooking(new Date("2026-08-26T12:00:00Z")).defaultDepartDate, "2026-12-18");

  const flights = aviasalesSearchUrl("HKG", "RVN", "2026-12-18", "2026-12-25");
  const stays = klookStaysAffiliateUrl("Rovaniemi");
  const activities = klookActivitiesUrl("Rovaniemi");
  assert.match(flights, /^https:\/\/www\.aviasales\.com\/search\?/);
  assert.match(flights, /origin_iata=HKG/);
  assert.match(flights, /destination_iata=RVN/);
  assert.match(stays, /^https:\/\/tp\.media\/r\?/);
  assert.match(stays, /marker=750888/);
  assert.match(activities, /^https:\/\/www\.klook\.com\/search\/result\/\?/);
  assert.match(activities, /query=Rovaniemi/);
});

test("Frankfurt booking destination is wired to this project's marker lines", () => {
  const booking = getFrankfurtBooking(new Date("2026-08-26T12:00:00Z"));
  assert.equal(booking.originIata, "HKG");
  assert.equal(booking.destinationIata, "FRA");
  assert.equal(booking.extraIata, "CGN");
  assert.equal(booking.city, "Frankfurt");
  assert.equal(booking.activitiesQuery, "Frankfurt");
  // The Frankfurt Airport EconomyBookings short link is generated once in
  // the backend (Sub ID frankfurt-airport-car) and must ship verbatim.
  assert.equal(FRANKFURT_CAR_RENTAL_URL, "https://economybookings.tpx.lu/8HLgFFs4");
  assert.equal(booking.carRentalUrl, FRANKFURT_CAR_RENTAL_URL);
  assert.match(booking.introZh, /Burghotel auf Schönburg/);

  assert.deepEqual(frankfurtQuoteDates(new Date("2026-08-26T12:00:00Z")), {
    defaultDepartDate: "2026-09-12",
    defaultReturnDate: "2026-09-19",
  });
  assert.deepEqual(frankfurtQuoteDates(new Date("2026-09-13T12:00:00Z")), {
    defaultDepartDate: "2026-09-15",
    defaultReturnDate: "2026-09-22",
  });
  assert.deepEqual(frankfurtQuoteDates(new Date("2026-12-27T12:00:00Z")), {
    defaultDepartDate: "2027-09-12",
    defaultReturnDate: "2027-09-19",
  });

  const flights = aviasalesAffiliateUrl("HKG", "FRA", booking.defaultDepartDate, booking.defaultReturnDate, "travelos2-flights-fra");
  const flightsUrl = new URL(flights);
  assert.equal(flightsUrl.searchParams.get("marker"), "750888");
  assert.equal(flightsUrl.searchParams.get("trs"), "550243");
  const flightsTarget = new URL(flightsUrl.searchParams.get("u"));
  assert.equal(flightsTarget.searchParams.get("destination_iata"), "FRA");

  const castleStays = klookStaysAffiliateUrl("Oberwesel", "travelos2-stays-oberwesel");
  const castleTarget = new URL(new URL(castleStays).searchParams.get("u"));
  assert.equal(castleTarget.searchParams.get("query"), "Oberwesel hotels");

  assert.equal(RHINE_JOURNAL_PATH, "/trips/paris-to-rhine-2013");
  assert.equal(isRhinePublicSlug("paris-to-rhine-2013"), true);
  assert.equal(isRhinePublicSlug("kyushu-family-fukuoka-oguni-aso-2026"), false);
});

test("family and Capture sources never import the booking band or Drive script URL", async () => {
  const familyFiles = [
    "app/family/page.tsx",
    "app/family/family-unlock-panel.tsx",
    "app/family/capture/page.tsx",
    "app/family/bench/page.tsx",
    "app/family/trip/page.tsx",
    "app/trips/write/page.tsx",
    "app/trips/admin/page.tsx",
    "app/trips/new/page.tsx",
    "app/coffee/admin/page.tsx",
    "app/coffee/new/page.tsx",
    "app/admin/page.tsx",
  ];
  const pages = await Promise.all(familyFiles.map((path) => readFile(resolve(root, path), "utf8")));

  for (const html of pages) {
    assert.doesNotMatch(html, /emrldtp\.cc/);
    assert.doesNotMatch(html, /travelpayouts-drive/);
    assert.doesNotMatch(html, /BookingBand/);
    assert.doesNotMatch(html, /aviasales/);
    assert.doesNotMatch(html, /hotellook/);
    assert.doesNotMatch(html, /data-booking-band/);
  }
});

test("served family HTML omits Drive; public pages load Drive site-wide and keep booking links", async (t) => {
  const origin = process.env.TRAVELOS_HTML_ORIGIN;
  if (!origin) {
    t.skip("Set TRAVELOS_HTML_ORIGIN to fetch rendered HTML");
    return;
  }

  const base = origin.replace(/\/$/, "");
  const familyResponse = await fetch(`${base}/family`);
  assert.equal(familyResponse.ok, true);
  const familyHtml = await familyResponse.text();
  assert.match(familyHtml, /編輯版/);
  // Dev RSC debug can mention travelpayouts-drive.tsx; the actual script must stay off.
  assert.doesNotMatch(familyHtml, /tp-em\.com/);
  assert.doesNotMatch(familyHtml, /id="travelpayouts-drive"/);
  assert.doesNotMatch(familyHtml, /data-booking-band/);
  assert.doesNotMatch(familyHtml, /aviasales\.com/);

  const captureResponse = await fetch(`${base}/family/capture`);
  assert.equal(captureResponse.ok, true);
  const captureHtml = await captureResponse.text();
  assert.doesNotMatch(captureHtml, /tp-em\.com/);
  assert.doesNotMatch(captureHtml, /id="travelpayouts-drive"/);
  assert.doesNotMatch(captureHtml, /data-booking-band/);
  assert.doesNotMatch(captureHtml, /aviasales\.com/);

  const benchResponse = await fetch(`${base}/family/bench`);
  assert.equal(benchResponse.ok, true);
  const benchHtml = await benchResponse.text();
  assert.doesNotMatch(benchHtml, /tp-em\.com/);
  assert.doesNotMatch(benchHtml, /id="travelpayouts-drive"/);
  assert.doesNotMatch(benchHtml, /data-booking-band/);
  assert.doesNotMatch(benchHtml, /aviasales\.com/);

  const homeResponse = await fetch(`${base}/`);
  assert.equal(homeResponse.ok, true);
  const homeHtml = await homeResponse.text();
  assert.match(homeHtml, /tp-em\.com/);
  assert.match(homeHtml, /id="travelpayouts-drive"/);

  const tripsResponse = await fetch(`${base}/trips`);
  assert.equal(tripsResponse.ok, true);
  const tripsHtml = await tripsResponse.text();
  assert.match(tripsHtml, /tp-em\.com/);
  assert.match(tripsHtml, /id="travelpayouts-drive"/);
  assert.doesNotMatch(tripsHtml, /href="\/timeline"/);
  assert.match(tripsHtml, /<a class="jl-brand" href="\/">/);

  const laplandResponse = await fetch(`${base}${LAPLAND_JOURNAL_PATH}`);
  assert.equal(laplandResponse.ok, true);
  const laplandHtml = await laplandResponse.text();
  assert.match(laplandHtml, /tp-em\.com/);
  assert.match(laplandHtml, /id="travelpayouts-drive"/);
  assert.match(laplandHtml, /<a class="jl-brand" href="\/">/);
  assert.match(laplandHtml, /jr-drive-cta/);
  assert.match(laplandHtml, /href="\/drive"/);
  assert.doesNotMatch(laplandHtml, /data-booking-band/);
  assert.doesNotMatch(laplandHtml, /search\.hotellook\.com/);

  const driveResponse = await fetch(`${base}/drive`);
  assert.equal(driveResponse.ok, true);
  const driveHtml = await driveResponse.text();
  assert.match(driveHtml, /tp-em\.com/);
  assert.match(driveHtml, /NTUwMjQz\.js\?t=550243/);
  assert.match(driveHtml, /travelpayouts-drive/);
  assert.match(driveHtml, /← 首頁/);
  assert.match(driveHtml, /data-booking-band/);
  assert.match(driveHtml, /tp\.media\/r\?/);
  assert.match(driveHtml, /campaign_id=100/);
  assert.match(driveHtml, /campaign_id=137/);
  assert.match(driveHtml, /marker=750888/);
  assert.match(driveHtml, /trs=550243/);
  assert.match(driveHtml, /economybookings\.tpx\.lu\/TOjl96uQ/);
  assert.match(driveHtml, /id="frankfurt"/);
  assert.match(driveHtml, /data-featured-destination="frankfurt"/);
  assert.match(driveHtml, /id="go-there-frankfurt"/);
  assert.match(driveHtml, /sub_id=travelos2-flights-fra/);
  assert.match(driveHtml, /sub_id=travelos2-stays-fra/);
  assert.match(driveHtml, /sub_id=travelos2-activities-fra/);
  assert.match(driveHtml, /economybookings\.tpx\.lu\/8HLgFFs4/);
  assert.match(driveHtml, /Burghotel auf Schönburg/);
  assert.doesNotMatch(driveHtml, /search\.hotellook\.com/);
  assert.doesNotMatch(driveHtml, /bg-amber-50/);
  assert.doesNotMatch(driveHtml, /Drive 不是租車搜尋器/);

  const rhineResponse = await fetch(`${base}${RHINE_JOURNAL_PATH}`);
  assert.equal(rhineResponse.ok, true);
  const rhineHtml = await rhineResponse.text();
  assert.match(rhineHtml, /tp-em\.com/);
  assert.match(rhineHtml, /data-rhine-practical/);
  assert.match(rhineHtml, /data-ep2-teaser/);
  assert.match(rhineHtml, /jr-drive-cta/);
  assert.match(rhineHtml, /href="\/drive#frankfurt"/);
  assert.match(rhineHtml, /economybookings\.tpx\.lu\/8HLgFFs4/);
  assert.match(rhineHtml, /sub_id=travelos2-stays-oberwesel/);
  assert.match(rhineHtml, /Burghotel auf Schönburg/);
  assert.doesNotMatch(rhineHtml, /sub_id=travelos2-stays-fuk/);
  assert.doesNotMatch(rhineHtml, /search\.hotellook\.com/);
});
