import Icon from './Icon'

const statusStyles = {
  OK: { color: 'text-tech-primary', label: 'Normal', message: 'Sistem aman' },
  WARNING: { color: 'text-tech-warning', label: 'Peringatan', message: 'Perlu tindakan' },
  DANGER: { color: 'text-tech-danger', label: 'Kritis', message: 'Segera periksa' },
  default: { color: 'text-slate-300', label: 'Belum diketahui', message: 'Tidak tersedia' },
}

const icons = { '°C': 'temperature', hPa: 'pressure', '%': 'battery' }

export default function StatusCard({ title, label, value, unit = '', status, isCompact = false }) {
  const key = status === 'WARN' ? 'WARNING' : status
  const style = Object.hasOwn(statusStyles, key) ? statusStyles[key] : statusStyles.default

  return (
    <article aria-label={title ?? label} className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-box">
          <Icon name={icons[unit] ?? 'pulse'} size={21} />
        </span>
        <h3 className="min-w-0 flex-1 break-words font-semibold">{title ?? label}</h3>
        <span className={`badge ${style.color}`}>{style.label}</span>
      </div>
      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-5xl font-semibold tabular-nums tracking-tight">{value ?? '—'}</span>
        <span className="text-xl font-medium text-slate-400">{unit}</span>
        <span aria-hidden="true" className={`ticks ${style.color}`} />
      </div>
      {!isCompact && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-1 border-t border-white/10 pt-4">
          <span className="text-[10px] font-semibold tracking-widest text-slate-400">INTEGRITY STATUS</span>
          <span className={`text-xs font-medium ${style.color}`}>{style.message}</span>
        </div>
      )}
    </article>
  )
}
