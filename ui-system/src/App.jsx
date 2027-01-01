import Icon, { Brand } from './components/Icon'
import { logout } from './store/session'
import { useEffect, useState } from 'react'
import PrimaryButton from './components/PrimaryButton'
import StatusCard from './components/StatusCard'
import LightControlCard from './components/LightControlCard'
import { fetchDashboard, readDashboardCache, writeDashboardCache, toggleLight } from './services/api'

// Bawaan PWA saat belum ada data BFF yang tersimpan.
const demoSensors = [
  { id: 'S1', title: 'Suhu Ruangan Q2.1', value: 24.5, unit: '°C', status: 'OK' },
  { id: 'S2', title: 'Suhu Ruangan Q2.2', value: 28.2, unit: '°C', status: 'WARNING' },
  { id: 'S3', title: 'Suhu Ruangan Q2.3', value: 33.2, unit: '°C', status: 'DANGER' },
]

export default function App() {
  const [switching, setSwitching] = useState(false)
  const [switchError, setSwitchError] = useState(false)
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
  async function handleToggle() {
    if (switching || !isConnected) return
    setSwitching(true)
    setSwitchError(false)
    try {
      await toggleLight()
      refresh()
    } catch {
      setSwitchError(true)
    } finally {
      setSwitching(false)
    }
  }

  const light = snapshot?.light
  const sensorSource = isConnected ? 'Data BFF' : snapshot ? 'Data terakhir dari BFF' : 'Data contoh'

  return (
    <>
      {!isOnline && (
        <div role="alert" className="sticky top-0 z-50 bg-red-700 motion-safe:animate-pulse px-5 py-3 text-center text-sm font-medium text-white">
          {snapshot
            ? 'Anda sedang offline. Menampilkan data BFF terakhir dari cache lokal.'
            : 'Anda sedang offline. Menampilkan data contoh dari cache lokal aplikasi.'}
        </div>
      )}
      <header className="border-b border-white/10 bg-[#102445] text-white">
        <div className="wrap flex items-center gap-2 py-5 sm:gap-4">
          <Brand />
          <span role="status" className={`ml-auto flex flex-col items-end text-[11px] sm:flex-row sm:items-center sm:gap-2 sm:text-xs font-medium ${isOnline ? 'text-blue-200' : 'text-red-200'}`}>
            <span className="hidden size-2 rounded-full sm:inline bg-current" />
            {isOnline ? 'Online' : 'Offline'}
            {isConnected && <span className="text-slate-300"><span className="hidden sm:inline">· </span>BFF terhubung</span>}
          </span>
          <button onClick={logout} aria-label="Keluar" className="flex items-center gap-2 border-l border-white/15 py-2 pl-2 sm:pl-4 text-sm text-slate-300 hover:text-white">
            <Icon name="exit" /><span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </header>

      <main className="wrap bg-tech-bg p-safe-area py-8 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="eyebrow">Monitoring IoT</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Dashboard Monitoring Suhu</h1>
          </div>
          <PrimaryButton disabled={!isOnline || isLoading || switching} onClick={() => { setSwitchError(false); refresh() }}>
            <Icon name="refresh" className={isLoading ? 'motion-safe:animate-spin' : ''} />
            Muat ulang data
          </PrimaryButton>
        </div>

        <div role="status" className="text-sm">
          {isLoading && <p className="mt-4 text-slate-600">Memuat data BFF…</p>}
          {switchError && <p className="mt-4 text-red-800">Perintah lampu gagal. Muat ulang untuk memeriksa status.</p>}
          {failed && <p className="mt-4 text-amber-800">Data BFF gagal dimuat. Coba muat ulang.</p>}
        </div>

        <section aria-labelledby="sensor-heading" className="mt-8 md:mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 id="sensor-heading" className="text-lg font-semibold">Ringkasan sensor</h2>
              {(!isLoading || snapshot) && (
                <p className="text-sm text-slate-600">{sensors.length} sensor · {sensorSource}</p>
              )}
            </div>
            <button
              aria-controls="sensor-grid"
              aria-pressed={isCompact}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-blue-50"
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
            <LightControlCard
              isOn={light?.isOn}
              brightness={light?.brightness}
              onToggle={handleToggle}
              disabled={!isConnected || switching}
            />
          </div>
        </section>

        <footer className="mt-10 flex items-center gap-2 border-t border-slate-200 pt-5 text-xs text-slate-600">
          <Icon name="pulse" /> SensorNodes · Progressive Web App
        </footer>
      </main>
    </>
  )
}

function useNetworkStatus() {
  const [network, setNetwork] = useState(() => ({
    isOnline: navigator.onLine,
    revision: 0,
  }))

  useEffect(() => {
    const updateNetworkStatus = () => {
      const isOnline = navigator.onLine
      setNetwork(({ revision }) => ({ isOnline, revision: revision + 1 }))
    }

    window.addEventListener('online', updateNetworkStatus)
    window.addEventListener('offline', updateNetworkStatus)

    return () => {
      window.removeEventListener('online', updateNetworkStatus)
      window.removeEventListener('offline', updateNetworkStatus)
    }
  }, [])

  return network
}

function useDashboard() {
  const { isOnline, revision } = useNetworkStatus()
  const [refreshCount, setRefreshCount] = useState(0)
  const [result, setResult] = useState(() => ({
    snapshot: readDashboardCache(),
    requestId: null,
    failed: false,
  }))
  const requestId = `${revision}:${refreshCount}`

  useEffect(() => {
    if (!isOnline) return

    const controller = new AbortController()
    const { signal } = controller
    fetchDashboard(signal)
      .then((snapshot) => {
        if (signal.aborted) return
        writeDashboardCache(snapshot)
        setResult({ snapshot, requestId, failed: false })
      })
      .catch(() => {
        if (signal.aborted) return
        setResult((previous) => ({ ...previous, requestId, failed: true }))
      })

    return () => controller.abort()
  }, [isOnline, requestId])

  const isLoading = isOnline && result.requestId !== requestId
  return {
    snapshot: result.snapshot,
    isOnline,
    isLoading,
    failed: isOnline && !isLoading && result.failed,
    isConnected: isOnline && !isLoading && !result.failed,
    refresh: () => setRefreshCount((count) => count + 1),
  }
}
