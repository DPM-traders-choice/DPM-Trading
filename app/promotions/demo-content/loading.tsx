import { ChartCandlestick } from 'lucide-react'

export default function DemoContentLoading() {
  return (
    <div role="status" className="grid min-h-[55svh] place-items-center bg-[#101829] px-6 pt-22 text-white">
      <div className="flex flex-col items-center gap-4">
        <span className="grid size-14 place-items-center rounded-xl border border-[#ebc66e]/35 bg-[#ebc66e]/10 text-[#ebc66e] motion-safe:animate-pulse">
          <ChartCandlestick size={26} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="text-sm font-medium text-slate-200">Loading demo contest…</span>
      </div>
    </div>
  )
}
