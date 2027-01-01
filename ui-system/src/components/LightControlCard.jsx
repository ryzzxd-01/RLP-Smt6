import Icon from './Icon'

export default function LightControlCard({ isOn, brightness, onToggle, disabled }) {
  const available = typeof isOn === 'boolean'
  return (
    <section aria-labelledby="light-heading" className="panel bg-white">
      <div className="flex items-center gap-3">
        <span className={isOn ? 'icon-box bg-amber-50 text-tech-warning' : 'icon-box bg-slate-100 text-slate-500'}>
          <Icon name="bulb" size={23} />
        </span>
        <h2 id="light-heading" className="flex-1 font-semibold">Status lampu</h2>
        <button type="button" role="switch" aria-checked={Boolean(isOn)} aria-label="Kendali lampu"
          onClick={onToggle} disabled={disabled || !available}
          className="flex min-h-11 items-center gap-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60">
          {available && (isOn ? 'Menyala' : 'Mati')}
          <span className={isOn ? 'switch bg-blue-600' : 'switch bg-slate-400'}>
            <span className={isOn ? 'thumb translate-x-5' : 'thumb'} />
          </span>
        </button>
      </div>
      {available ? (
        <>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-5xl font-semibold tracking-tight">{brightness}</span>
            <span className="text-xl font-medium text-slate-500">%</span>
            <span className="ml-auto text-xs font-medium text-slate-600">Kecerahan</span>
          </div>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
            <div className="h-full rounded-full bg-tech-warning" style={{ width: brightness + '%' }} />
          </div>
        </>
      ) : <p className="mt-6 text-sm text-slate-600">Data lampu belum tersedia.</p>}
    </section>
  )
}
