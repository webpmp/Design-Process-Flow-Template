import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import type { ReactNode } from 'react';

const shortestDays = 67;
const longestDays = 145;
const averageDays = Math.round((shortestDays + longestDays) / 2);

const formatDuration = (days: number) => ({
  weeks: (days / 5).toFixed(1),
  months: (days / 20).toFixed(1),
});

interface EstimateCardProps {
  label: string;
  days: number;
  icon: ReactNode;
}

function EstimateCard({ label, days, icon }: EstimateCardProps) {
  const duration = formatDuration(days);

  return (
    <div className="flex min-h-32 items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-4">
      <div>
        <div className="mb-1 text-xs font-bold text-black">{label}</div>
        <div className="text-2xl font-semibold text-gray-900">{days} days</div>
        <div className="mt-1 text-xs text-gray-600">
          {duration.weeks} weeks • {duration.months} months
        </div>
      </div>
      <div className="ml-4 shrink-0 text-gray-600">{icon}</div>
    </div>
  );
}

const iconClassName = 'h-10 w-10';
const iconProps = {
  className: iconClassName,
  fill: 'none',
  stroke: 'currentColor',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
} as const;

export default function EstimateIconAlternatives() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-[1400px]">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Design Process Flow
        </Link>

        <header className="mb-8 max-w-3xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Design Review</div>
          <h1 className="text-3xl font-semibold text-gray-950">Estimate Icon Alternatives</h1>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            Compare three coordinated, neutral icon systems using the same project estimates.
          </p>
        </header>

        <div className="space-y-5">
          <section className="rounded-xl border border-gray-300 bg-white p-5 shadow-sm">
            <div className="mb-5 border-b border-gray-200 pb-4">
              <div className="text-xs font-bold uppercase tracking-wide text-gray-500">Option 1</div>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Time of Day</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <EstimateCard
                label="Shortest Estimate"
                days={shortestDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 18h18M5 14h1m12 0h1M7.1 9.1l.7.7m8.4 0 .7-.7M12 6v1M7 18a5 5 0 0110 0M4 21h16" />
                  </svg>
                }
              />
              <EstimateCard
                label="Average Estimate"
                days={averageDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 19h18M12 4v2M5.6 8.6L7 10m10-1.4L15.6 10M3 14h2m14 0h2M8 14a4 4 0 018 0M6 17h12" />
                  </svg>
                }
              />
              <EstimateCard
                label="Longest Estimate"
                days={longestDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M18.5 15.5A7 7 0 019 6.5a7 7 0 1010.5 9zM17.5 5v2m-1-1h2M20 9v1.5m-.75-.75h1.5" />
                  </svg>
                }
              />
            </div>
          </section>

          <section className="rounded-xl border border-gray-300 bg-white p-5 shadow-sm">
            <div className="mb-5 border-b border-gray-200 pb-4">
              <div className="text-xs font-bold uppercase tracking-wide text-gray-500">Option 2</div>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Duration</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <EstimateCard
                label="Shortest Estimate"
                days={shortestDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 3h10M7 21h10M8 3c0 4 1.5 5.5 4 7 2.5-1.5 4-3 4-7M8 21c0-4 1.5-5.5 4-7 2.5 1.5 4 3 4 7M10.75 18h2.5" />
                  </svg>
                }
              />
              <EstimateCard
                label="Average Estimate"
                days={averageDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 3h10M7 21h10M8 3c0 4 1.5 5.5 4 7 2.5-1.5 4-3 4-7M8 21c0-4 1.5-5.5 4-7 2.5 1.5 4 3 4 7M10 6h4M10 18h4M12 10v4" />
                  </svg>
                }
              />
              <EstimateCard
                label="Longest Estimate"
                days={longestDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 3h10M7 21h10M8 3c0 4 1.5 5.5 4 7 2.5-1.5 4-3 4-7M8 21c0-4 1.5-5.5 4-7 2.5 1.5 4 3 4 7M9.5 6h5M9.5 18h5M12 9v6" />
                  </svg>
                }
              />
            </div>
          </section>

          <section className="rounded-xl border border-gray-300 bg-white p-5 shadow-sm">
            <div className="mb-5 border-b border-gray-200 pb-4">
              <div className="text-xs font-bold uppercase tracking-wide text-gray-500">Option 3</div>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">Calendar</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <EstimateCard
                label="Shortest Estimate"
                days={shortestDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z" />
                    <rect x="7" y="12" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                  </svg>
                }
              />
              <EstimateCard
                label="Average Estimate"
                days={averageDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z" />
                    <rect x="7" y="12" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                    <rect x="10.75" y="12" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                    <rect x="7" y="16" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                  </svg>
                }
              />
              <EstimateCard
                label="Longest Estimate"
                days={longestDays}
                icon={
                  <svg {...iconProps}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 3v3m10-3v3M4 9h16M6 5h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z" />
                    <rect x="7" y="12" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                    <rect x="10.75" y="12" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                    <rect x="14.5" y="12" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                    <rect x="7" y="16" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                    <rect x="10.75" y="16" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                    <rect x="14.5" y="16" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none" />
                  </svg>
                }
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
