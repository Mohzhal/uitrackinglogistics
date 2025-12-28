import { useState, useMemo } from "react"
import { Search, Plus, Eye } from "lucide-react"
import {
  MapContainer,
  TileLayer,
  Polyline,
  useMapEvents,
} from "react-leaflet"
import { QRCodeCanvas } from "qrcode.react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
})

const PAGE_SIZE = 5

const Deliveries = () => {
  const [showForm, setShowForm] = useState(false)
  const [selectedDelivery, setSelectedDelivery] = useState(null)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [page, setPage] = useState(1)

  const [form, setForm] = useState({
    senderName: "",
    vehiclePlate: "",
    item: "",
    quantity: "",
    destinationLat: "",
    destinationLng: "",
  })

  const deliveries = [
    {
      id: "DO-001",
      senderName: "PT Sumber Jaya",
      driver: "Andi Saputra",
      vehicle: "B 1234 ABC",
      destination: "Pabrik Karawang",
      status: "On Route",
      route: [
        [-6.200, 106.816],
        [-6.240, 106.860],
      ],
    },
    {
      id: "DO-002",
      senderName: "CV Maju Bersama",
      driver: "Budi Santoso",
      vehicle: "B 5678 XYZ",
      destination: "Pabrik Bekasi",
      status: "Pending",
      route: [],
    },
  ]

  /* ================= SEARCH & FILTER ================= */
  const filtered = useMemo(() => {
    return deliveries.filter((d) => {
      const q = search.toLowerCase()
      const matchSearch =
        d.id.toLowerCase().includes(q) ||
        d.senderName.toLowerCase().includes(q) ||
        d.driver.toLowerCase().includes(q) ||
        d.vehicle.toLowerCase().includes(q) ||
        d.destination.toLowerCase().includes(q)

      const matchStatus = statusFilter ? d.status === statusFilter : true
      return matchSearch && matchStatus
    })
  }, [search, statusFilter])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  )

  const statusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700"
      case "On Route":
        return "bg-blue-100 text-blue-700"
      case "Completed":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const payload = {
      sender_name: form.senderName,
      vehicle_plate: form.vehiclePlate,
      item: form.item,
      quantity: form.quantity,
      destination: {
        lat: form.destinationLat,
        lng: form.destinationLng,
      },
    }

    console.log("CREATE DELIVERY PAYLOAD:", payload)
    setShowForm(false)
    setForm({
      senderName: "",
      vehiclePlate: "",
      item: "",
      quantity: "",
      destinationLat: "",
      destinationLng: "",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Deliveries</h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          <Plus size={18} /> Create Delivery
        </button>
      </div>

      {/* FILTER */}
      <div className="mt-6 bg-white p-4 rounded-xl shadow-sm flex gap-3">
        <div className="relative">
          <Search className="absolute top-2.5 left-3 text-gray-400" size={16} />
          <input
            value={search}
            onChange={(e) => {
              setPage(1)
              setSearch(e.target.value)
            }}
            placeholder="Search delivery..."
            className="pl-9 border rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <select
          className="border rounded-lg px-3 py-2 text-sm"
          onChange={(e) => {
            setPage(1)
            setStatusFilter(e.target.value)
          }}
        >
          <option value="">All Status</option>
          <option>Pending</option>
          <option>On Route</option>
          <option>Completed</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="mt-4 bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {["ID", "Sender", "Driver", "Vehicle", "Destination", "Status", "Action"].map(
                (h) => (
                  <th key={h} className="px-6 py-4 text-left text-gray-600">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {paginated.map((d) => (
              <tr key={d.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{d.id}</td>
                <td className="px-6 py-4">{d.senderName}</td>
                <td className="px-6 py-4">{d.driver}</td>
                <td className="px-6 py-4">{d.vehicle}</td>
                <td className="px-6 py-4">{d.destination}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${statusColor(
                      d.status
                    )}`}
                  >
                    {d.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => setSelectedDelivery(d)}
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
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
          className="px-3 py-2 border rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Prev
        </button>
        <span className="px-3 py-2 text-sm">{page} / {totalPages || 1}</span>
        <button 
          disabled={page === totalPages} 
          onClick={() => setPage(page + 1)} 
          className="px-3 py-2 border rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Next
        </button>
      </div>

      {/* CREATE DELIVERY */}
      {showForm && (
        <Modal title="Create Delivery" onClose={() => setShowForm(false)}>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <Input 
              label="Sender Name" 
              value={form.senderName} 
              onChange={(e) => setForm({ ...form, senderName: e.target.value })} 
              required 
            />
            <Input 
              label="Vehicle Plate" 
              placeholder="B 1234 ABC" 
              value={form.vehiclePlate} 
              onChange={(e) => setForm({ ...form, vehiclePlate: e.target.value.toUpperCase() })} 
              required 
            />
            <Input 
              label="Item" 
              value={form.item} 
              onChange={(e) => setForm({ ...form, item: e.target.value })} 
              required 
            />
            <Input 
              label="Quantity" 
              type="number" 
              value={form.quantity} 
              onChange={(e) => setForm({ ...form, quantity: e.target.value })} 
              required 
            />

            <div className="col-span-2">
              <p className="font-semibold mb-2">Pick Destination on Map</p>
              <MapPicker onPick={(lat, lng) => setForm({ ...form, destinationLat: lat, destinationLng: lng })} />
            </div>

            <Input label="Latitude" value={form.destinationLat} readOnly />
            <Input label="Longitude" value={form.destinationLng} readOnly />

            <div className="col-span-2 flex justify-end gap-3 mt-4">
              <button 
                onClick={() => setShowForm(false)} 
                className="px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit} 
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
              >
                Create
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* VIEW DELIVERY + QR */}
      {selectedDelivery && (
        <Modal title={`Delivery Detail - ${selectedDelivery.id}`} onClose={() => setSelectedDelivery(null)}>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <p className="mb-2"><strong>Sender:</strong> {selectedDelivery.senderName}</p>
              <p className="mb-2"><strong>Driver:</strong> {selectedDelivery.driver}</p>
              <p className="mb-2"><strong>Vehicle:</strong> {selectedDelivery.vehicle}</p>
              <p className="mb-2"><strong>Status:</strong> {selectedDelivery.status}</p>

              <MapContainer center={[-6.23, 106.85]} zoom={11} className="h-60 w-full rounded-xl mt-3">
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {selectedDelivery.route.length > 0 && <Polyline positions={selectedDelivery.route} color="blue" />}
              </MapContainer>
            </div>

            <div className="border rounded-xl p-4 text-center">
              <h3 className="font-semibold mb-2">Scan to Start Trip</h3>
              <div id="print-area" className="bg-white p-3 inline-block">
                <QRCodeCanvas value={selectedDelivery.id} size={160} />
                <p className="text-xs mt-2">{selectedDelivery.id}</p>
              </div>
              <button 
                onClick={() => window.print()} 
                className="mt-4 bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800"
              >
                Print Barcode
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

/* MAP PICKER */
const MapPicker = ({ onPick }) => {
  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        onPick(e.latlng.lat.toFixed(6), e.latlng.lng.toFixed(6))
      },
    })
    return null
  }

  return (
    <MapContainer center={[-6.2, 106.8]} zoom={11} className="h-64 rounded-xl">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <LocationMarker />
    </MapContainer>
  )
}

/* REUSABLE */
const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-[85%] max-w-4xl rounded-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between mb-4">
        <h2 className="font-bold text-xl">{title}</h2>
        <button 
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
        >
          ✕
        </button>
      </div>
      {children}
    </div>
  </div>
)

const Input = ({ label, ...props }) => (
  <div>
    <label className="text-gray-600 text-sm block mb-1">{label}</label>
    <input {...props} className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
  </div>
)

export default Deliveries