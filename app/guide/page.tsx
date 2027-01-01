import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "《AI 入門指南》免費下載 | 趙博士",
  description:
    "不會英文、沒學過程式，也能叫 AI 幫你做事。趙博士的《AI 入門指南》，免費下載，不用註冊、不用留資料，哪天作者累了就收起來。",
  alternates: { canonical: "/guide" },
  openGraph: {
    title: "《AI 入門指南》免費下載",
    description: "不會英文、沒學過程式，也能叫 AI 幫你做事。",
    images: [{ alt: "《AI 入門指南》封面", url: "https://travelos2.6nyk2gbggc.workers.dev/guide/cover.jpg" }],
    type: "website",
    url: "/guide",
  },
};

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center px-6 py-14 text-center">
      {/* 作者 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://travelos2.6nyk2gbggc.workers.dev/guide/author.jpg"
        alt="趙博士"
        width={112}
        height={112}
        className="h-28 w-28 rounded-full object-cover shadow-md ring-2 ring-[#0f4f48]/20"
      />
      <h1 className="mt-5 font-serif text-3xl font-bold tracking-wide text-[#18211f]">
        趙博士
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#18211f]/75">
        <span className="block">在跨國公司做過多年大數據與 AI 分析，</span>
        <span className="block">也在幾個國家的大學教過書。現在說說 AI 給你聽。</span>
      </p>

      {/* 書 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://travelos2.6nyk2gbggc.workers.dev/guide/cover.jpg"
        alt="《AI 入門指南》封面"
        width={760}
        height={1075}
        className="mt-12 w-64 max-w-full rounded-md shadow-2xl ring-1 ring-black/10 sm:w-72"
      />
      <h2 className="mt-8 font-serif text-2xl font-bold tracking-wide text-[#18211f]">
        《AI 入門指南》
      </h2>
      <p className="mt-2 text-base text-[#18211f]/75">
        不會英文、沒學過程式，也能叫 AI 幫你做事
      </p>

      {/* 下載 */}
      <a
        href="/guide/ai-guide.pdf"
        download
        className="mt-10 inline-block rounded-full bg-[#0f4f48] px-12 py-4 text-lg font-bold tracking-widest text-white shadow-lg transition hover:bg-[#14736a]"
      >
        免費下載
      </a>
      <p className="mt-3 text-sm text-[#18211f]/60">免費下載，不用註冊、不用留資料，哪天作者累了就收起來</p>
      <p className="mt-1 text-xs text-[#18211f]/45">
        PDF・28 頁・不用註冊，不用留資料
      </p>
    </main>
  );
}
