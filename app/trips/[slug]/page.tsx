import { BookingBand } from "@/components/booking-band";
import { FrankfurtDriveCta } from "@/components/frankfurt-drive-cta";
import { JournalReader } from "@/components/journal-reader";
import { KyushuDriveCta } from "@/components/kyushu-drive-cta";
import { KyushuRouteMap } from "@/components/kyushu-route-map";
import { LaplandDriveCta } from "@/components/lapland-drive-cta";
import { RhinePractical } from "@/components/rhine-practical";
import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { readPublicTripBySlug } from "@/lib/public-trip";
import { isKyushuPublicSlug, isLaplandPublicSlug, isRhinePublicSlug } from "@/lib/travelpayouts";
import { projectJournalForReader } from "@/lib/journal-entry-kind";
import { tripCover } from "@/lib/trip-cover";
import { isTripPublic } from "@/lib/trip-visibility";

export const dynamic = "force-dynamic";
interface TripDetailPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ id?: string }>;
}
const loadPublicTrip = cache((slug: string, id?: string) => readPublicTripBySlug(slug, undefined, undefined, id));

export async function generateMetadata({ params, searchParams }: TripDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = await loadPublicTrip(slug, (await searchParams)?.id);
  if (!trip || !isTripPublic(trip)) return {};
  const cover = tripCover(trip);
  const title = `${trip.title} - ${trip.city}, ${trip.country}`;
  const description = trip.summary;
  return {
    title, description,
    alternates: { canonical: `/trips/${trip.slug}` },
    openGraph: { title, description, type: "article", url: `/trips/${trip.slug}`,
      images: cover ? [{alt: cover.caption ?? trip.title, url: cover.storageKey}] : [] },
    twitter: { description },
  };
}

export default async function TripDetailPage({ params, searchParams }: TripDetailPageProps) {
  const { slug } = await params;
  const trip = await loadPublicTrip(slug, (await searchParams)?.id);
  if (!trip || !isTripPublic(trip)) notFound();
  return (
    <>
      <JournalReader trip={projectJournalForReader(trip)} />
      {isKyushuPublicSlug(trip.slug) ? <KyushuRouteMap /> : null}
      {isRhinePublicSlug(trip.slug) ? <RhinePractical /> : null}
      {isLaplandPublicSlug(trip.slug) ? <LaplandDriveCta /> : null}
      {isKyushuPublicSlug(trip.slug) ? <KyushuDriveCta /> : null}
      {isRhinePublicSlug(trip.slug) ? <FrankfurtDriveCta /> : null}
      {trip.booking && !isRhinePublicSlug(trip.slug) && !isLaplandPublicSlug(trip.slug) && !isKyushuPublicSlug(trip.slug) ? (
        <BookingBand destination={trip.booking} />
      ) : null}
    </>
  );
}
