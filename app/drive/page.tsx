import type { Metadata } from "next";
import Link from "next/link";
import { BookingBand } from "@/components/booking-band";
import { StorefrontHomeLink } from "@/components/storefront-home-link";
import {
  drivePageMetadata,
  getFrankfurtBooking,
  getKyushuBooking,
  getLaplandBooking,
  KYUSHU_COVER_PHOTO,
  KYUSHU_JOURNAL_PATH,
  LAPLAND_COVER_PHOTO,
  LAPLAND_JOURNAL_PATH,
  RHINE_COVER_PHOTO,
  RHINE_JOURNAL_PATH,
} from "@/lib/travelpayouts";

export const metadata: Metadata = {
  alternates: {
    canonical: "/drive",
  },
  description: drivePageMetadata.description,
  openGraph: {
    description: drivePageMetadata.description,
    images: [{ alt: "北極圈紅柱與聖誕老人村尖頂。 / Arctic Circle pillars and Santa Claus Office.", url: LAPLAND_COVER_PHOTO }],
    title: drivePageMetadata.title,
    type: "website",
    url: "/drive",
  },
  title: drivePageMetadata.title,
};

export default function DrivePage() {
  return (
    <main className="min-h-screen bg-stone-50 text-zinc-950" data-booking-desk="">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StorefrontHomeLink />
            <Link
              className="inline-flex min-h-11 items-center rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-950"
              href={LAPLAND_JOURNAL_PATH}
            >
              遊記 / Journal
            </Link>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal-700">Go there</p>
            <h1 className="mt-2 max-w-4xl text-4xl font-semibold tracking-normal text-zinc-950 sm:text-6xl">
              出發去拉普蘭 / Go to Lapland
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-600">
              先讀羅瓦涅米的冬日遊記，再用下面的表格搜尋航班、住宿與活動。目的地是羅瓦涅米、赫爾辛基、聖誕老人村與北極圈。
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-600">
              Read the Rovaniemi winter journal, then search flights, stays, and things to do. The destination language
              stays concrete: Rovaniemi, Helsinki, Santa Claus Village, and the Arctic Circle.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <article
          className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
          data-featured-destination="lapland"
        >
          <Link className="grid min-h-11 gap-0 md:grid-cols-[minmax(0,16rem)_1fr]" href={LAPLAND_JOURNAL_PATH}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="北極圈紅柱與聖誕老人村。 / Arctic Circle pillars at Santa Claus Village."
              className="h-48 w-full object-cover md:h-full"
              src={LAPLAND_COVER_PHOTO}
            />
            <div className="flex min-h-11 flex-col justify-center p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">Featured journal</p>
              <h2 className="mt-2 text-2xl font-semibold">芬蘭拉普蘭 / Finnish Lapland</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                十二月。深冬。白晝只剩兩三小時。廣場上有一條線，走過去就是北極圈。然後往南，赫爾辛基。
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                December. Midwinter. Two or three hours of daylight. A line in the square you can walk across. Then south, to Helsinki.
              </p>
              <p className="mt-4 text-sm font-semibold text-teal-800">閱讀遊記 / Read the journal</p>
            </div>
          </Link>
        </article>

        <div className="mt-6">
          <BookingBand destination={getLaplandBooking()} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl scroll-mt-8 px-6 pb-8 lg:px-10" id="kyushu">
        <div className="border-t border-zinc-200 pt-8">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal-700">Go there · Kyushu</p>
          <h2 className="mt-2 max-w-4xl text-3xl font-semibold tracking-normal text-zinc-950 sm:text-4xl">
            訂九州福岡的機票、住宿與活動
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600">
            先讀九州家庭慢遊的遊記，再用下面的表格搜尋航班、住宿、活動與自駕租車。住宿就是遊記裡那幾間：福岡天神的
            Solaria 西鉄ホテル福岡、THE GATE HOTEL 福岡、由布院的界 由布院、奧日田溫泉梅響、久住高原的 Flügel 久住。
          </p>
        </div>

        <article
          className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
          data-featured-destination="kyushu"
        >
          <Link className="grid min-h-11 gap-0 md:grid-cols-[minmax(0,16rem)_1fr]" href={KYUSHU_JOURNAL_PATH}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="小國町附近的竹庵：份量與明太子。公路旁一餐就記住了。 / A roadside lunch near Oguni, Aso."
              className="h-48 w-full object-cover md:h-full"
              src={KYUSHU_COVER_PHOTO}
            />
            <div className="flex min-h-11 flex-col justify-center p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">Featured journal</p>
              <h3 className="mt-2 text-2xl font-semibold">九州家庭慢遊 / Kyushu family slow trip</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                八月底到九月初，Serena 自駕。天神先住 Solaria 一晚起程；中間住界 由布院、奧日田梅響、Flügel
                久住；福岡收尾改住 THE GATE HOTEL。
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Late August into September, a self-drive slow trip: Solaria in Tenjin first, then Kai Yufuin,
                Umehibiki, and Flügel Kuju, closing back in Fukuoka at THE GATE HOTEL.
              </p>
              <p className="mt-4 text-sm font-semibold text-teal-800">閱讀遊記 / Read the journal</p>
            </div>
          </Link>
        </article>

        <div className="mt-6">
          <BookingBand destination={getKyushuBooking()} id="go-there-kyushu" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl scroll-mt-8 px-6 pb-8 lg:px-10" id="frankfurt">
        <div className="border-t border-zinc-200 pt-8">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal-700">Go there · Frankfurt & Rhine</p>
          <h2 className="mt-2 max-w-4xl text-3xl font-semibold tracking-normal text-zinc-950 sm:text-4xl">
            訂法蘭克福與萊茵河的機票、住宿與活動
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600">
            先讀從巴黎走向萊茵河的遊記，再用下面的表格搜尋航班、住宿、活動與機場租車。萊茵河段的住宿就是奧伯韋瑟爾的古堡旅館
            Burghotel auf Schönburg；行程重點是萊茵河遊船、Katz 與 Maus 雙堡、羅蕾萊，再到呂德斯海姆的畫眉鳥巷。
          </p>
        </div>

        <article
          className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
          data-featured-destination="frankfurt"
        >
          <Link className="grid min-h-11 gap-0 md:grid-cols-[minmax(0,16rem)_1fr]" href={RHINE_JOURNAL_PATH}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="巴黎凱旋門揭開這趟歐洲行程。 / The Arc de Triomphe opens this European journey."
              className="h-48 w-full object-cover md:h-full"
              src={RHINE_COVER_PHOTO}
            />
            <div className="flex min-h-11 flex-col justify-center p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">Featured journal</p>
              <h3 className="mt-2 text-2xl font-semibold">從巴黎走向萊茵河 / Paris to the Rhine</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                從凱旋門出發，進入德國木構小鎮與萊茵河古堡。城市、石牆、河岸在一週裡換景，是一趟連續的歐洲旅程。
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                From the Arc de Triomphe into German timber towns and the castles of the Rhine — one continuous
                European journey, changing scene by scene over a week.
              </p>
              <p className="mt-4 text-sm font-semibold text-teal-800">閱讀遊記 / Read the journal</p>
            </div>
          </Link>
        </article>

        <div className="mt-6">
          <BookingBand destination={getFrankfurtBooking()} id="go-there-frankfurt" />
        </div>
      </section>
    </main>
  );
}
