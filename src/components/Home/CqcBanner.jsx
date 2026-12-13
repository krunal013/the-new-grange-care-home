import { CQC } from "@/lib/site";

export default function CqcBanner() {
  return (
    <section aria-label="Care Quality Commission rating" className="px-4 md:px-10 lg:px-20">
      <div className="flex flex-col gap-5 rounded-2xl border border-purple-100 bg-white px-6 py-6 shadow-sm sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="flex items-center gap-5">
          <span className="shrink-0 rounded-xl bg-purple-700 px-5 py-3 text-2xl font-semibold text-white">
            {CQC.rating}
          </span>
          <div>
            <h2 className="text-lg font-semibold text-[#2d1b4e] md:text-xl">
              Rated {CQC.rating} by the Care Quality Commission
            </h2>
            <p className="mt-1 text-sm text-gray-600 md:text-base">
              Latest report published {CQC.reportDate}
            </p>
          </div>
        </div>
        <a
          href={CQC.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center rounded-full border border-purple-600 px-6 py-3 font-medium text-purple-700 transition hover:bg-purple-600 hover:text-white"
        >
          Read our CQC report
        </a>
      </div>
    </section>
  );
}
