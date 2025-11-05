import ChartsSection from './dashboard/ChartsSection'
import DataTable from './dashboard/DataTable'

export default function Page() {
  return (
    <main className="p-6 min-h-screen">
      <h1 className="text-2xl font-bold text-purple-700 mb-6">🧩 ITGC Dashboard</h1>
      <ChartsSection />
      <DataTable />
    </main>
  )
}
