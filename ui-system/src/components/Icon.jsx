const paths = {
  pulse: 'M2 12h5l3-9 4 18 3-9h5',
  temperature: 'M9 13.5V5a3 3 0 1 1 6 0v8.5a5 5 0 1 1-6 0ZM12 10v7m0-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2M18 5h2m-2 4h1',
  pressure: 'M4 19a10 10 0 1 1 16 0H4ZM12 15l5-6M5 13h1m2-5 1 1m3-3v1m6 6h1',
  battery: 'M3 6h15q1 0 1 1v10q0 1-1 1H3q-1 0-1-1V7q0-1 1-1ZM22 10v4M6 10v4m4-4v4',
  bulb: 'M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9ZM10 20h4m-3 2.5h2M10 9l2 2 2-2m-2 2v6',
  refresh: 'M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5',
  compact: 'M3 5h18M3 12h18M3 19h18',
  detail: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  exit: 'M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5m5-14 5 5-5 5m5-5H9',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
}

export default function Icon({ name, size = 18, className }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={paths[name]} />
    </svg>
  )
}

export function Brand() {
  return (
    <div className="flex items-center gap-2 text-base sm:gap-2.5 sm:text-xl font-bold tracking-tight">
      <span className="grid size-9 place-items-center rounded-xl bg-tech-primary text-tech-bg">
        <Icon name="pulse" size={24} />
      </span>
      SensorNodes
    </div>
  )
}
