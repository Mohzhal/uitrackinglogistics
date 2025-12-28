import { useState, useMemo } from "react"
import { Eye, Search } from "lucide-react"

const PAGE_SIZE = 5

const Trips = () => {
  const [activeTab, setActiveTab] = useState("Active")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [selectedTrip, setSelectedTrip] = useState(null)

  const trips = [
    {
      id: "TRIP-001",
      deliveryId: "DO-001",
      driver: "Andi Saputra",
      vehicle: "B 1234 ABC",
      status: "Active",
      startTime: "08:00",
      endTime: null,
      duration: null,
      date: "2025-02-10",
    },
    {
      id: "TRIP-002",
      deliveryId: "DO-002",
      driver: "Budi Santoso",
      vehicle: "B 5678 XYZ",
      status: "Pending Verification",
      startTime: "07:30",
      endTime: "10:20",
      duration: "2h 50m",
      date: "2025-02-10",
    },
    {
      id: "TRIP-003",
      deliveryId: "DO-003",
      driver: "Rizal",
      vehicle: "B 9999 DEF",
      status: "Completed",
      startTime: "06:45",
      endTime: "09:00",
      duration: "2h 15m",
      date: "2025-02-09",
    },
  ]

  /* ================= FILTER ================= */
  const filtered = useMemo(() => {
    return trips.filter((t) => {
      const matchTab = t.status === activeTab
      const matchSearch =
        t.id.toLowerCase().includes(search.toLowerCase()) ||
        t.driver.toLowerCase().includes(search.toLowerCase()) ||
        t.vehicle.toLowerCase().includes(search.toLowerCase())
      return matchTab && matchSearch
    })
  }, [activeTab, search])

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  )

  const statusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-blue-100 text-blue-700"
      case "Pending Verification":
        return "bg-yellow-100 text-yellow-700"
      case "Completed":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <>
      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-4">Trips</h1>

      {/* TABS */}
      <div className="flex gap-2 mb-4">
        {["Active", "Pending Verification", "Completed"].map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab)
              setPage(1)
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              activeTab === tab
                ? "bg-black text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* SEARCH */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex justify-between">
        <div className="relative">
          <Search className="absolute top-2.5 left-3 text-gray-400" size={16} />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search trip..."
            className="pl-9 border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <p className="text-sm text-gray-400">
          Showing {filtered.length} trips
        </p>
      </div>

      {/* TABLE */}
      <div className="mt-4 bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {[
                "Trip ID",
                "Delivery",
                "Driver",
                "Vehicle",
                "Status",
                "Date",
                "Action",
              ].map((h) => (
                <th key={h} className="px-6 py-4 text-left text-gray-600">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((t) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{t.id}</td>
                <td className="px-6 py-4">{t.deliveryId}</td>
                <td className="px-6 py-4">{t.driver}</td>
                <td className="px-6 py-4">{t.vehicle}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${statusColor(
                      t.status
                    )}`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="px-6 py-4">{t.date}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => setSelectedTrip(t)}
                    className="flex items-center gap-1"
                  >
                    <Eye size={16} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-end mt-4 gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-2 border rounded-lg text-sm"
        >
          Prev
        </button>
        <span className="px-3 py-2 text-sm">
          {page} / {totalPages || 1}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-2 border rounded-lg text-sm"
        >
          Next
        </button>
      </div>

      {/* VIEW TRIP DETAIL */}
      {selectedTrip && (
        <Modal
          title={`Trip Detail - ${selectedTrip.id}`}
          onClose={() => setSelectedTrip(null)}
        >
          <div className="grid grid-cols-2 gap-4 text-sm">
            <Detail label="Trip ID" value={selectedTrip.id} />
            <Detail label="Delivery ID" value={selectedTrip.deliveryId} />
            <Detail label="Driver" value={selectedTrip.driver} />
            <Detail label="Vehicle" value={selectedTrip.vehicle} />
            <Detail label="Start Time" value={selectedTrip.startTime} />
            <Detail label="End Time" value={selectedTrip.endTime || "-"} />
            <Detail label="Duration" value={selectedTrip.duration || "-"} />
            <Detail label="Status" value={selectedTrip.status} />
          </div>
        </Modal>
      )}
    </>
  )
}

/* ================= REUSABLE ================= */
const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-[80%] max-w-3xl rounded-2xl p-6 shadow-xl">
      <div className="flex justify-between mb-4">
        <h2 className="font-bold">{title}</h2>
        <button onClick={onClose}>✕</button>
      </div>
      {children}
    </div>
  </div>
)

const Detail = ({ label, value }) => (
  <div>
    <p className="text-gray-500">{label}</p>
    <p className="font-semibold">{value}</p>
  </div>
)

export default Trips
