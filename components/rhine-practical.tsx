import { FRANKFURT_CAR_RENTAL_URL, klookStaysAffiliateUrl } from "@/lib/travelpayouts";

/**
 * Saveable Rhine practical sheet on the Paris-to-Rhine journal page: the
 * castle-hotel search entry, the Frankfurt Airport car-rental comparison,
 * a one-page itinerary table, and the Episode 2 teaser slot.
 *
 * Every stop in the table is from the Frankfurt series' own Episode 1
 * material (Oberwesel castle hotel, the river boat, Katz/Maus, the
 * Lorelei, Rüdesheim's Drosselgasse) — nothing here is invented. The
 * stays link follows the Step 4 pattern: Klook keyword search for
 * "Oberwesel hotels" wrapped in this project's tp.media redirect; Klook
 * exposes no date parameters for hotel search, so the copy says to pick
 * dates on Klook.
 */
const RHINE_STOPS: { place: string; note: string }[] = [
  {
    place: "奧伯韋瑟爾 Oberwesel",
    note: "住進古堡旅館 Burghotel auf Schönburg——幾百年的真古堡改建成的旅館，房間大得像一間屋子",
  },
  {
    place: "萊茵河遊船",
    note: "從古堡一帶上船，沿河而下，古堡一座一座從窗外過去",
  },
  {
    place: "Katz／Maus 雙堡",
    note: "貓堡與鼠堡隔河相望，是這段河上最有名的老對手",
  },
  {
    place: "羅蕾萊 Lorelei",
    note: "河道最窄、水流最急的彎，船到這裡都會放慢速度",
  },
  {
    place: "呂德斯海姆 Rüdesheim",
    note: "葡萄園酒鄉小鎮，畫眉鳥巷 Drosselgasse 慢慢逛，香腸、豬腳、啤酒收尾",
  },
];

export function RhinePractical() {
  const castleStaysHref = klookStaysAffiliateUrl("Oberwesel", "travelos2-stays-oberwesel");

  return (
    <section className="journal-site jr-rhine-practical" data-rhine-practical="">
      <div className="jl-wrap">
        <p className="jl-eyebrow">RHINE PRACTICAL · 萊茵河實用頁</p>
        <h2>萊茵河古堡段・一頁行程表</h2>
        <p className="jr-rhine-caption">
          法蘭克福系列第一集走的萊茵河段：先存起來，哪天你要去萊茵河，照著走就行。
        </p>

        <table className="jr-rhine-table">
          <thead>
            <tr>
              <th scope="col">站點</th>
              <th scope="col">看什麼</th>
            </tr>
          </thead>
          <tbody>
            {RHINE_STOPS.map((stop, index) => (
              <tr key={stop.place}>
                <th scope="row">
                  {index + 1}. {stop.place}
                </th>
                <td>{stop.note}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="jr-rhine-actions">
          <article className="jr-rhine-action">
            <h3>古堡旅館查詢</h3>
            <p>
              那間古堡旅館 Burghotel auf Schönburg 就在奧伯韋瑟爾。先在 Klook 查 Oberwesel
              的住宿與房價，日期請在 Klook 上選。
            </p>
            <a className="jl-button" href={castleStaysHref} rel="noopener noreferrer" target="_blank">
              查奧伯韋瑟爾古堡旅館 ↗
            </a>
          </article>

          <article className="jr-rhine-action">
            <h3>法蘭克福機場租車</h3>
            <p>
              萊茵河段是自駕最方便。法蘭克福機場取車的比價入口在這裡，先比再訂。
            </p>
            <a className="jl-button" href={FRANKFURT_CAR_RENTAL_URL} rel="noopener noreferrer" target="_blank">
              法蘭克福機場租車比價 ↗
            </a>
          </article>
        </div>

        <div className="jr-rhine-teaser" data-ep2-teaser="">
          <p className="jl-eyebrow">第二集預告 · NEXT EPISODE</p>
          <h3>機場翻盤</h3>
          <p>
            第一集的結尾，他們的名字從法蘭克福機場的系統裡消失，飛機也飛走了。第二集，看他們怎麼離開機場。
          </p>
        </div>
      </div>
    </section>
  );
}
