'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

const data = [
  { month: 'Jan', actual: 2400, forecast: 2400 },
  { month: 'Feb', actual: 2300, forecast: 2300 },
  { month: 'Mar', actual: 2100, forecast: 2100 },
  { month: 'Apr', actual: 2600, forecast: 2500 },
  { month: 'May', actual: 2450, forecast: 2700 },
  { month: 'Jun', actual: 2900, forecast: 2900 },
  { month: 'Jul', forecast: 3100, actual: null },
  { month: 'Aug', forecast: 3300, actual: null },
  { month: 'Sep', forecast: 3500, actual: null },
]

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/50 rounded-lg p-3 shadow-xl">
        <p className="text-white font-semibold text-sm">{payload[0].payload.month}</p>
        {payload.map((entry: any, index: number) => (
          entry.value && (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value}
            </p>
          )
        ))}
      </div>
    )
  }
  return null
}

export default function ForecastSection() {
  return (
    <div className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 backdrop-blur-xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Predictive / Forecast Insights
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Next 3 months revenue forecast
        </p>
      </div>

      <div className="h-72 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0 / 0.1)" vertical={false} />
            <XAxis dataKey="month" stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <YAxis stroke="oklch(0.55 0.1 0)" style={{ fontSize: '12px' }} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine x="Jun" stroke="oklch(0.2 0 0 / 0.2)" strokeDasharray="3 3" label="Forecast Period" />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="oklch(0.7 0.18 262)"
              strokeWidth={3}
              dot={(props) => {
                const { cx, cy, payload } = props
                if (payload.actual === null) return null
                return (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={5}
                    fill="oklch(0.7 0.18 262)"
                  />
                )
              }}
              animationDuration={800}
              isAnimationActive={true}
              name="Actual"
            />
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="oklch(0.75 0.15 200)"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={(props) => {
                const { cx, cy } = props
                return (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={4}
                    fill="oklch(0.75 0.15 200)"
                  />
                )
              }}
              animationDuration={800}
              isAnimationActive={true}
              name="Forecast"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-slate-50 dark:bg-slate-700/20 rounded-lg border border-slate-200 dark:border-slate-600/30">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            JUL PROJECTION
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            $3.1M
          </p>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-700/20 rounded-lg border border-slate-200 dark:border-slate-600/30">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            AUG PROJECTION
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            $3.3M
          </p>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-700/20 rounded-lg border border-slate-200 dark:border-slate-600/30">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            SEP PROJECTION
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            $3.5M
          </p>
        </div>
      </div>
    </div>
  )
}
