
import { LucideIcon } from "lucide-react";

interface SummaryCardProps {
  title: string;
  value: number;
  description: string;
  icon: LucideIcon;
}

export default function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
}: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-[#111113] p-5 transition hover:border-zinc-700">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-400">
          {title}
        </p>

        <div className="rounded-lg bg-blue-500/10 p-2">
          <Icon size={19} className="text-blue-400" />
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-3xl font-bold tracking-tight">
          {value}
        </h3>

        <p className="mt-1 text-xs text-zinc-500">
          {description}
        </p>
      </div>
    </div>
  );
}
