import Link from "next/link";

/**
 * Public trip-page bridge to the Kyushu section of the booking desk
 * (/drive#kyushu). Rendered only on the Kyushu family journal page
 * (see app/trips/[slug]/page.tsx); mirrors LaplandDriveCta.
 */
export function KyushuDriveCta() {
  return (
    <section className="journal-site jr-drive-cta">
      <div className="jl-wrap">
        <p className="jl-eyebrow">GO THERE · KYUSHU</p>
        <h2>旅程看完了，換你出發去九州。</h2>
        <p className="jr-drive-cta-copy">
          福岡的機票、住宿、活動與自駕租車，都在訂房檯一次搜尋好。
        </p>
        <Link className="jl-button" href="/drive#kyushu">
          訂九州福岡的機票、住宿與活動 ↗
        </Link>
      </div>
    </section>
  );
}
