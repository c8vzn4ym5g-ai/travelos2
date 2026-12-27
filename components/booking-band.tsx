import { AffiliateDisclosure } from "@/components/affiliate-disclosure";
import {
  aviasalesAffiliateUrl,
  klookActivitiesAffiliateUrl,
  klookStaysAffiliateUrl,
  type BookingDestination,
} from "@/lib/travelpayouts";

const submitClass =
  "inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[color:var(--pine)] px-4 text-sm font-semibold text-white";
const secondaryClass =
  "inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[color:var(--line)] bg-white px-4 text-sm font-semibold text-[color:var(--ink)]";

export function BookingBand({ destination, id = "go-there" }: { destination: BookingDestination; id?: string }) {
  const destKey = destination.destinationIata.toLowerCase();
  const flightsHref = aviasalesAffiliateUrl(
    destination.originIata,
    destination.destinationIata,
    destination.defaultDepartDate,
    destination.defaultReturnDate,
    `travelos2-flights-${destKey}`,
  );
  const extraFlightsHref = aviasalesAffiliateUrl(
    destination.originIata,
    destination.extraIata,
    destination.defaultDepartDate,
    destination.defaultReturnDate,
    `travelos2-flights-${destination.extraIata.toLowerCase()}`,
  );
  const staysHref = klookStaysAffiliateUrl(destination.city, `travelos2-stays-${destKey}`);
  const activitiesHref = klookActivitiesAffiliateUrl(destination.activitiesQuery, `travelos2-activities-${destKey}`);

  return (
    <section className="travel-panel rounded-3xl p-5 sm:p-7" data-booking-band="" id={id}>
      <p className="travel-kicker text-xs">Go there</p>
      <h2 className="travel-hand mt-2 text-2xl font-semibold text-[color:var(--ink)] sm:text-3xl">出發 / Go there</h2>
      <p className="travel-muted mt-3 text-sm leading-7">{destination.introZh}</p>
      <p className="travel-muted mt-2 text-sm leading-7">{destination.introEn}</p>

      <div className="mt-6 grid gap-5">
        <article className="rounded-2xl border border-[color:var(--line)] bg-white/70 p-4">
          <h3 className="font-semibold text-[color:var(--ink)]">航班 / Flights</h3>
          <p className="travel-muted mt-1 text-sm leading-6">
            Aviasales · {destination.originIata} → {destination.destinationIata} or {destination.extraIata} ·{" "}
            {destination.defaultDepartDate} → {destination.defaultReturnDate}
          </p>
          <p className="travel-muted mt-1 text-sm leading-6">日期已預填，可在 Aviasales 修改 / Dates are pre-filled; adjust them on Aviasales</p>
          <div className="mt-4 grid gap-3">
            <a className={submitClass} href={flightsHref} rel="noopener noreferrer" target="_blank">
              搜尋航班 / Search flights to {destination.city}
            </a>
            <a className={secondaryClass} href={extraFlightsHref} rel="noopener noreferrer" target="_blank">
              或搜尋飛往 {destination.extraCity} 的航班 / Or flights to {destination.extraCity}
            </a>
          </div>
        </article>

        <article className="rounded-2xl border border-[color:var(--line)] bg-white/70 p-4">
          <h3 className="font-semibold text-[color:var(--ink)]">住宿 / Stays</h3>
          <p className="travel-muted mt-1 text-sm leading-6">Klook · {destination.city}</p>
          <p className="travel-muted mt-1 text-sm leading-6">
            建議入住 {destination.defaultDepartDate} · 退房 {destination.defaultReturnDate}，日期請在 Klook 上選 /
            Suggested {destination.defaultDepartDate} → {destination.defaultReturnDate}; pick dates on Klook
          </p>
          <a className={`${submitClass} mt-4`} href={staysHref} rel="noopener noreferrer" target="_blank">
            在 Klook 搜尋住宿 / Search stays on Klook
          </a>
        </article>

        <article className="rounded-2xl border border-[color:var(--line)] bg-white/70 p-4">
          <h3 className="font-semibold text-[color:var(--ink)]">活動 / Things to do</h3>
          <p className="travel-muted mt-1 text-sm leading-6">
            Klook · {destination.city}, {destination.country}
          </p>
          <a className={`${submitClass} mt-4`} href={activitiesHref} rel="noopener noreferrer" target="_blank">
            {destination.cityZh}活動 / Things to do in {destination.city}
          </a>
        </article>

        {destination.carRentalUrl ? (
          <article className="rounded-2xl border border-[color:var(--line)] bg-white/70 p-4">
            <h3 className="font-semibold text-[color:var(--ink)]">租車 / Car rental</h3>
            <p className="travel-muted mt-1 text-sm leading-6">EconomyBookings · {destination.city}</p>
            <a
              className={`${submitClass} mt-4`}
              href={destination.carRentalUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              搜尋租車 / Search car rentals
            </a>
          </article>
        ) : null}
      </div>

      <AffiliateDisclosure className="mt-6" />
    </section>
  );
}
