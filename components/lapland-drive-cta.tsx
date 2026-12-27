import Link from "next/link";

/**
 * Public trip-page bridge to the Lapland booking desk (/drive).
 * Rendered only on the Lapland journal page (see app/trips/[slug]/page.tsx);
 * copy and styling mirror the journal ending block and the home page bands.
 */
export function LaplandDriveCta() {
  return (
    <section className="journal-site jr-drive-cta">
      <div className="jl-wrap">
        <p className="jl-eyebrow">GO THERE · LAPLAND</p>
        <h2>旅程看完了，換你出發去拉普蘭。</h2>
        <p className="jr-drive-cta-copy">
          羅瓦涅米的機票、住宿與北極圈活動，都在訂房檯一次搜尋好。
        </p>
        <Link className="jl-button" href="/drive">
          訂拉普蘭的機票、住宿與活動 ↗
        </Link>
      </div>
    </section>
  );
}
