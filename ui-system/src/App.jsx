import Icon, { Brand } from './components/Icon'
import { logout } from './store/session'
import { useState } from 'react'
import PrimaryButton from './components/PrimaryButton'
import StatusCard from './components/StatusCard'
import useDashboard from './hooks/useDashboard'

// Bawaan PWA saat belum ada data BFF yang tersimpan.
const demoSensors = [
  { id: 'S1', title: 'Suhu Ruangan Q2.1', value: 24.5, unit: '°C', status: 'OK' },
  { id: 'S2', title: 'Suhu Ruangan Q2.2', value: 28.2, unit: '°C', status: 'WARNING' },
  { id: 'S3', title: 'Suhu Ruangan Q2.3', value: 33.2, unit: '°C', status: 'DANGER' },
]

export default function App() {
  const [isCompact, setIsCompact] = useState(false)
  const { snapshot, isOnline, isLoading, isConnected, failed, refresh } = useDashboard()
  const sensors = snapshot
    ? snapshot.sensors.map(({ id, deviceName, reading }) => ({
        id,
        title: deviceName,
        value: reading.current,
        unit: reading.unit,
        status: reading.isOptimal ? 'OK' : 'DANGER',
      }))
    : isLoading ? [] : demoSensors
  const light = snapshot?.light
  const sensorSource = isConnected ? 'Data BFF' : snapshot ? 'Data terakhir dari BFF' : 'Data contoh'

  return (
    <>
      {!isOnline && (
        <div role="alert" className="sticky top-0 z-50 bg-amber-200 px-5 py-3 text-center text-sm font-medium text-amber-950">
          {snapshot
            ? 'Anda sedang offline. Menampilkan data BFF terakhir dari cache lokal.'
            : 'Anda sedang offline. Menampilkan data contoh dari cache lokal aplikasi.'}
        </div>
      )}
      <header className="border-b border-white/10 bg-tech-bg">
        <div className="wrap flex items-center gap-2 py-5 sm:gap-4">
          <Brand />
          <span role="status" className={`ml-auto flex flex-col items-end text-[11px] sm:flex-row sm:items-center sm:gap-2 sm:text-xs font-medium ${isOnline ? 'text-tech-primary' : 'text-tech-danger'}`}>
            <span className="hidden size-2 rounded-full sm:inline bg-current" />
            {isOnline ? 'Online' : 'Offline'}
            {isConnected && <span className="text-slate-400"><span className="hidden sm:inline">· </span>BFF terhubung</span>}
          </span>
          <button onClick={logout} aria-label="Keluar" className="flex items-center gap-2 border-l border-white/15 py-2 pl-2 sm:pl-4 text-sm text-slate-300 hover:text-white">
            <Icon name="exit" /><span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </header>

      <main className="wrap py-8 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="eyebrow">Monitoring IoT</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Dashboard Monitoring Suhu</h1>
          </div>
          <PrimaryButton disabled={!isOnline || isLoading} onClick={refresh}>
            <Icon name="refresh" className={isLoading ? 'motion-safe:animate-spin' : ''} />
            Muat ulang data
          </PrimaryButton>
        </div>

        <div role="status" className="text-sm">
          {isLoading && <p className="mt-4 text-slate-300">Memuat data BFF…</p>}
          {failed && <p className="mt-4 text-tech-warning">Data BFF gagal dimuat. Coba muat ulang.</p>}
        </div>

        <section aria-labelledby="sensor-heading" className="mt-8 md:mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 id="sensor-heading" className="text-lg font-semibold">Ringkasan sensor</h2>
              {(!isLoading || snapshot) && (
                <p className="text-sm text-slate-400">{sensors.length} sensor · {sensorSource}</p>
              )}
            </div>
            <button
              aria-controls="sensor-grid"
              aria-pressed={isCompact}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/15 px-3 text-xs font-medium text-slate-200 hover:bg-white/5"
              onClick={() => setIsCompact((current) => !current)}
            >
              <Icon name={isCompact ? 'detail' : 'compact'} size={16} />
              {isCompact ? 'Tampilkan detail' : 'Gunakan tampilan ringkas'}
            </button>
          </div>

          <div id="sensor-grid" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sensors.map((sensor) => (
              <StatusCard key={sensor.id} {...sensor} isCompact={isCompact} />
            ))}
            <section aria-labelledby="light-heading" className="panel lamp">
              <div className="flex items-center gap-3">
                <span className="icon-box"><Icon name="bulb" size={21} /></span>
                <h2 id="light-heading" className="flex-1 font-semibold">Status lampu</h2>
                {light && (
                  <span className={`badge ${light.isOn ? 'text-tech-warning' : 'text-slate-300'}`}>
                    {light.isOn ? 'Menyala' : 'Mati'}
                  </span>
                )}
              </div>
              {light ? (
                <>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-5xl font-semibold tracking-tight">{light.brightness}</span>
                    <span className="text-xl font-medium text-slate-400">%</span>
                    <span className="ml-auto text-xs font-medium text-slate-300">Kecerahan</span>
                  </div>
                  <div className={isCompact ? "mt-3" : "mt-6 flex h-8 items-center"} aria-hidden="true">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-tech-warning" style={{ width: light.brightness + '%' }} />
                    </div>
                  </div>
                </>
              ) : (
                <p className="mt-6 text-sm text-slate-400">Data lampu belum tersedia.</p>
              )}
            </section>
          </div>
        </section>

        <footer className="mt-10 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-slate-400">
          <Icon name="pulse" /> SensorNodes · Progressive Web App
        </footer>
      </main>
    </>
  )
}
