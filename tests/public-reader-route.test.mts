import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript/lib/typescript.js";
import { projectJournalForReader } from "../lib/journal-entry-kind.ts";

async function readerModule(trip: unknown) {
  const requested: string[] = [];
  const source = await readFile(new URL("../app/trips/[slug]/page.tsx", import.meta.url), "utf8");
  const modules: Record<string, unknown> = {
    react: { cache: (fn: unknown) => fn },
    "react/jsx-runtime": { Fragment: "fragment", jsx: (type: unknown, props: unknown) => ({type,props}), jsxs: (type: unknown, props: unknown) => ({type,props}) },
    "@/components/journal-reader": { JournalReader: "shared-reader" },
    "@/components/kyushu-drive-cta": { KyushuDriveCta: "kyushu-drive-cta" },
    "@/components/kyushu-route-map": { KyushuRouteMap: "kyushu-route-map" },
    "@/components/lapland-drive-cta": { LaplandDriveCta: "lapland-drive-cta" },
    "@/components/frankfurt-drive-cta": { FrankfurtDriveCta: "frankfurt-drive-cta" },
    "@/components/rhine-practical": { RhinePractical: "rhine-practical" },
    "@/components/booking-band": { BookingBand: "booking-band" },
    "@/lib/travelpayouts": {
      isKyushuPublicSlug: (slug: string) => slug === "kyushu-family-fukuoka-oguni-aso-2026",
      isLaplandPublicSlug: (slug: string) => slug.startsWith("finland-lapland-winter-journal"),
      isRhinePublicSlug: (slug: string) => slug === "paris-to-rhine-2013",
    },
    "@/lib/journal-entry-kind": { projectJournalForReader },
    "@/lib/trip-cover": { tripCover: () => null },
    "@/lib/public-trip": { readPublicTripBySlug: async (slug: string) => { requested.push(slug); return trip; } },
    "@/lib/trip-visibility": { isTripPublic: () => true },
    "@/lib/lapland-storefront-copy": { storefrontMetaDescription: (summary: string) => summary },
    "next/navigation": { notFound: () => { throw new Error("NOT_FOUND"); } },
  };
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
  const exports: any = {};
  new Function("require", "exports", output)((id: string) => {
    if (id === "@/lib/editable-store") throw new Error("Reader must not load the full editable store");
    return modules[id] ?? {};
  }, exports);
  return { exports, requested };
}

test("reader metadata requests only the selected public slug", async () => {
  const { exports, requested } = await readerModule({ slug: "selected", title: "Selected story", city: "Kyoto", country: "Japan", summary: "Saved story", photos: [] });
  const metadata = await exports.generateMetadata({ params: Promise.resolve({ slug: "selected" }) });
  assert.deepEqual(requested, ["selected"]);
  assert.equal(metadata.title, "Selected story - Kyoto, Japan");
});

test("Lapland renders saved content through the same reader as editable preview", async () => {
  const trip = {slug:"finland-lapland-winter-journal",title:"My saved title",summary:"My saved introduction",journalEntries:[{id:"story",body:"Saved story"},{id:"plan",entryKind:"plan"}],travelRoute:[],photos:[]};
  const {exports} = await readerModule(trip);
  const args = {params:Promise.resolve({slug:trip.slug})};
  const view = await exports.default(args);
  assert.equal(view.type,"fragment");
  const children = [view.props.children].flat();
  const reader = children.find((child:any)=>child?.type==="shared-reader");
  assert.ok(reader,"Lapland page must render through the shared reader");
  assert.equal(reader.props.trip.title,trip.title);
  assert.equal(reader.props.trip.summary,trip.summary);
  assert.deepEqual(reader.props.trip.journalEntries.map((entry:any)=>entry.id),["story"]);
  assert.ok(children.some((child:any)=>child?.type==="lapland-drive-cta"),"Lapland page must carry the booking-desk CTA");
  assert.ok(!children.some((child:any)=>child?.type==="kyushu-drive-cta"),"Lapland page must not carry the Kyushu CTA");
  assert.ok(!children.some((child:any)=>child?.type==="frankfurt-drive-cta"),"Lapland page must not carry the Frankfurt CTA");
  assert.ok(!children.some((child:any)=>child?.type==="rhine-practical"),"Lapland page must not carry the Rhine practical sheet");
  assert.equal((await exports.generateMetadata(args)).description,trip.summary);
});

test("Kyushu renders through the shared reader with route map and booking CTA", async () => {
  const trip = {slug:"kyushu-family-fukuoka-oguni-aso-2026",title:"Kyushu family",summary:"Kyushu intro",journalEntries:[{id:"story",body:"Saved story"}],travelRoute:[],photos:[]};
  const {exports} = await readerModule(trip);
  const args = {params:Promise.resolve({slug:trip.slug})};
  const view = await exports.default(args);
  assert.equal(view.type,"fragment");
  const children = [view.props.children].flat();
  const reader = children.find((child:any)=>child?.type==="shared-reader");
  assert.ok(reader,"Kyushu page must render through the shared reader");
  assert.ok(children.some((child:any)=>child?.type==="kyushu-route-map"),"Kyushu page must carry the route map overview");
  assert.ok(children.some((child:any)=>child?.type==="kyushu-drive-cta"),"Kyushu page must carry the booking-desk CTA");
  assert.ok(!children.some((child:any)=>child?.type==="lapland-drive-cta"),"Kyushu page must not carry the Lapland CTA");
  assert.ok(!children.some((child:any)=>child?.type==="frankfurt-drive-cta"),"Kyushu page must not carry the Frankfurt CTA");
  assert.ok(!children.some((child:any)=>child?.type==="rhine-practical"),"Kyushu page must not carry the Rhine practical sheet");
});

test("Rhine renders through the shared reader with practical sheet and booking CTA", async () => {
  const trip = {slug:"paris-to-rhine-2013",title:"Paris to Rhine",summary:"Rhine intro",journalEntries:[{id:"story",body:"Saved story"}],travelRoute:[],photos:[]};
  const {exports} = await readerModule(trip);
  const args = {params:Promise.resolve({slug:trip.slug})};
  const view = await exports.default(args);
  assert.equal(view.type,"fragment");
  const children = [view.props.children].flat();
  const reader = children.find((child:any)=>child?.type==="shared-reader");
  assert.ok(reader,"Rhine page must render through the shared reader");
  assert.ok(children.some((child:any)=>child?.type==="rhine-practical"),"Rhine page must carry the practical sheet");
  assert.ok(children.some((child:any)=>child?.type==="frankfurt-drive-cta"),"Rhine page must carry the booking-desk CTA");
  assert.ok(!children.some((child:any)=>child?.type==="lapland-drive-cta"),"Rhine page must not carry the Lapland CTA");
  assert.ok(!children.some((child:any)=>child?.type==="kyushu-drive-cta"),"Rhine page must not carry the Kyushu CTA");
});

test("missing public reader uses the same selected lookup and returns not found", async () => {
  const { exports, requested } = await readerModule(null);
  await assert.rejects(exports.default({ params: Promise.resolve({ slug: "missing" }) }), /NOT_FOUND/);
  assert.deepEqual(requested, ["missing"]);
});

const sampleBooking = {
  activitiesQuery: "Milan",
  carRentalUrl: "https://example.com/car-rental",
  city: "Milan",
  cityZh: "米蘭",
  country: "Italy",
  defaultDepartDate: "2027-04-09",
  defaultReturnDate: "2027-04-16",
  destinationIata: "MIL",
  extraCity: "Frankfurt",
  extraIata: "FRA",
  introEn: "Fly from Taipei (TPE) into Milan (MIL).",
  introZh: "從台北（TPE）飛往米蘭（MIL）。",
  originIata: "TPE",
};

test("generic trip with a booking record renders the data-driven booking band only", async () => {
  const trip = {slug:"frankfurt-airport-to-milan",title:"Airport turnaround",summary:"Frankfurt to Milan intro",journalEntries:[{id:"story",body:"Saved story"}],travelRoute:[],photos:[],booking:sampleBooking};
  const {exports} = await readerModule(trip);
  const args = {params:Promise.resolve({slug:trip.slug})};
  const view = await exports.default(args);
  assert.equal(view.type,"fragment");
  const children = [view.props.children].flat();
  const reader = children.find((child:any)=>child?.type==="shared-reader");
  assert.ok(reader,"Generic booking page must render through the shared reader");
  const band = children.find((child:any)=>child?.type==="booking-band");
  assert.ok(band,"Generic trip with booking must carry the booking band");
  assert.deepEqual(band.props.destination,sampleBooking);
  assert.ok(!children.some((child:any)=>child?.type==="rhine-practical"),"Generic booking page must not carry the Rhine practical sheet");
  assert.ok(!children.some((child:any)=>child?.type==="frankfurt-drive-cta"),"Generic booking page must not carry the Frankfurt CTA");
  assert.ok(!children.some((child:any)=>child?.type==="lapland-drive-cta"),"Generic booking page must not carry the Lapland CTA");
  assert.ok(!children.some((child:any)=>child?.type==="kyushu-drive-cta"),"Generic booking page must not carry the Kyushu CTA");
  assert.ok(!children.some((child:any)=>child?.type==="kyushu-route-map"),"Generic booking page must not carry the Kyushu route map");
});

test("hard-coded trips keep their own blocks even when a booking record exists", async () => {
  const trip = {slug:"paris-to-rhine-2013",title:"Paris to Rhine",summary:"Rhine intro",journalEntries:[{id:"story",body:"Saved story"}],travelRoute:[],photos:[],booking:sampleBooking};
  const {exports} = await readerModule(trip);
  const args = {params:Promise.resolve({slug:trip.slug})};
  const view = await exports.default(args);
  const children = [view.props.children].flat();
  assert.ok(children.some((child:any)=>child?.type==="rhine-practical"),"Rhine page must keep the practical sheet");
  assert.ok(children.some((child:any)=>child?.type==="frankfurt-drive-cta"),"Rhine page must keep the booking-desk CTA");
  assert.ok(!children.some((child:any)=>child?.type==="booking-band"),"Rhine page must not also render the generic booking band");
});

test("generic trip without a booking record renders no booking band", async () => {
  const trip = {slug:"some-other-trip",title:"Other story",summary:"Other intro",journalEntries:[{id:"story",body:"Saved story"}],travelRoute:[],photos:[]};
  const {exports} = await readerModule(trip);
  const args = {params:Promise.resolve({slug:trip.slug})};
  const view = await exports.default(args);
  const children = [view.props.children].flat();
  assert.ok(!children.some((child:any)=>child?.type==="booking-band"),"Trip without booking must not render the booking band");
});
