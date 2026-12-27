import { KYUSHU_ROUTE_MAP_IMAGE } from "@/lib/travelpayouts";

/**
 * Owner's pre-trip route plan for the Kyushu family trip, shown on the
 * journal page as an overview map. The image is the plan drawn before
 * departure; the caption says so, and the journal itself is the record
 * of what actually happened.
 */
export function KyushuRouteMap() {
  return (
    <section className="journal-site jr-route-map">
      <div className="jl-wrap">
        <p className="jl-eyebrow">ROUTE MAP · KYUSHU</p>
        <h2>路線總覽</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="福岡・大分 8 日自駕慢遊計劃路線圖：熊本機場進、福岡會合、由布院收尾，沿途日田、九重、竹田與阿蘇。"
          className="jr-route-map-img"
          src={KYUSHU_ROUTE_MAP_IMAGE}
        />
        <p className="jr-route-map-caption">計劃路線圖（出發前計劃版）——實際行程順序以遊記為準。</p>
      </div>
    </section>
  );
}
