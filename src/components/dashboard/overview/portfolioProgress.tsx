
interface PortfolioProgressProps {
  percentage: number;
  completedSections: number;
  totalSections: number;
}

export default function PortfolioProgress({
  percentage,
  completedSections,
  totalSections,
}: PortfolioProgressProps) {
  const progress = Math.min(100, Math.max(0, percentage));

  return (
    <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-white">
            Portfolio completion
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            Complete your portfolio to make a stronger impression.
          </p>
        </div>

        <span className="text-2xl font-bold text-blue-400">
          {progress}%
        </span>
      </div>

      <div
        className="mt-6 h-2 w-full overflow-hidden rounded-full bg-zinc-800"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Portfolio completion"
      >
        <div
          className="h-full rounded-full bg-blue-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-zinc-500">
        {completedSections} of {totalSections} sections completed
      </p>
    </section>
  );
}
