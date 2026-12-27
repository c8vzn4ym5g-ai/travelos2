import Link from "next/link";

/**
 * Public trip-page bridge to the Frankfurt section of the booking desk
 * (/drive#frankfurt). Rendered only on the Paris-to-Rhine journal page
 * (see app/trips/[slug]/page.tsx); mirrors LaplandDriveCta / KyushuDriveCta.
 */
export function FrankfurtDriveCta() {
  return (
    <section className="journal-site jr-drive-cta">
      <div className="jl-wrap">
        <p className="jl-eyebrow">GO THERE · FRANKFURT & RHINE</p>
        <h2>旅程看完了，換你出發去萊茵河。</h2>
        <p className="jr-drive-cta-copy">
          法蘭克福與萊茵河的機票、住宿、活動與機場租車，都在訂房檯一次搜尋好。
        </p>
        <Link className="jl-button" href="/drive#frankfurt">
          訂法蘭克福與萊茵河的機票、住宿與活動 ↗
        </Link>
      </div>
    </section>
  );
}
