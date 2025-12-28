import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Polyline, Marker } from "react-leaflet"
import { Truck, Navigation, MapPin } from "lucide-react"
import L from "leaflet"
import ReactDOMServer from "react-dom/server"
import "leaflet/dist/leaflet.css"

/* ================= LEAFLET DEFAULT ICON FIX ================= */
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
})

/* ================= LUCIDE TRUCK ICON (DIV ICON) ================= */
const truckIcon = new L.DivIcon({
  className: "",
  html: ReactDOMServer.renderToString(
    <div
      style={{
        background: "white",
        borderRadius: "50%",
        padding: "6px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        border: "2px solid #2563eb",
      }}
    >
      <Truck size={28} color="#2563eb" />
    </div>
  ),
  iconSize: [42, 42],
  iconAnchor: [21, 21],
})

const factoryIcon = new L.DivIcon({
  className: "",
  html: ReactDOMServer.renderToString(
    <div
      style={{
        background: "#ecfdf5",
        borderRadius: "50%",
        padding: "6px",
        border: "2px solid #16a34a",
        boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
      }}
    >
      <MapPin size={26} color="#16a34a" />
    </div>
  ),
  iconSize: [40, 40],
  iconAnchor: [20, 40],
})

/* ================= DUMMY TRIPS ================= */
const trips = [
  {
    tripId: "TRIP-001",
    driver: "Andi Saputra",
    vehicle: "B 1234 ABC",
    status: "MOVING",
    progress: 65,
    current: [-6.235, 106.845],
    destination: [-6.300, 106.900],
    destinationName: "Pabrik Karawang",
  },
  {
    tripId: "TRIP-002",
    driver: "Budi Santoso",
    vehicle: "B 5678 XYZ",
    status: "MOVING",
    progress: 40,
    current: [-6.215, 106.820],
    destination: [-6.250, 106.860],
    destinationName: "Pabrik Bekasi",
  },
  {
    tripId: "TRIP-003",
    driver: "Citra Dewi",
    vehicle: "B 9012 DEF",
    status: "MOVING",
    progress: 80,
    current: [-6.280, 106.880],
    destination: [-6.350, 106.950],
    destinationName: "Pabrik Cikarang",
  },
]

const Tracking = () => {
  const [selectedTrip, setSelectedTrip] = useState(null)
  const [route, setRoute] = useState([])
  const [loading, setLoading] = useState(false)

  /* ================= FETCH ROUTE OSRM ================= */
  useEffect(() => {
    if (!selectedTrip) return

    const fetchRoute = async () => {
      setLoading(true)
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${selectedTrip.current[1]},${selectedTrip.current[0]};${selectedTrip.destination[1]},${selectedTrip.destination[0]}?overview=full&geometries=geojson`
        const res = await fetch(url)
        const data = await res.json()

        const coords =
          data.routes?.[0]?.geometry?.coordinates?.map(
            ([lng, lat]) => [lat, lng]
          ) || []

        setRoute(coords)
      } catch (err) {
        console.error("Routing error:", err)
      }
      setLoading(false)
    }

    fetchRoute()
  }, [selectedTrip])

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <Navigation className="text-blue-600" size={30} />
        <h1 className="text-3xl font-bold">Live Tracking</h1>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-3 gap-6">
        {trips.map((trip) => (
          <div
            key={trip.tripId}
            onClick={() => setSelectedTrip(trip)}
            className="cursor-pointer bg-white rounded-2xl shadow hover:shadow-xl transition p-5 border"
          >
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="font-bold text-lg">{trip.driver}</h3>
                <p className="text-sm text-gray-500">{trip.vehicle}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-xl">
                <Truck className="text-blue-600" size={26} />
              </div>
            </div>

            <div className="flex justify-between text-sm mb-1">
              <span>Status</span>
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs">
                ON PROCESS
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: `${trip.progress}%` }}
              />
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
              <MapPin size={16} />
              {trip.destinationName}
            </div>
          </div>
        ))}
      </div>

      {/* MAP MODAL */}
      {selectedTrip && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white w-full max-w-6xl rounded-2xl shadow-xl overflow-hidden">
            <div className="p-5 border-b flex justify-between items-center">
              <div>
                <h2 className="font-bold text-xl">
                  {selectedTrip.driver} – {selectedTrip.vehicle}
                </h2>
                <p className="text-sm text-gray-600">
                  Tujuan: {selectedTrip.destinationName}
                </p>
              </div>
              <button onClick={() => setSelectedTrip(null)}>✕</button>
            </div>

            <div className="relative">
              {loading && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                  Loading route...
                </div>
              )}

              <MapContainer
                center={selectedTrip.current}
                zoom={12}
                className="h-[500px] w-full"
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                {route.length > 0 && (
                  <Polyline positions={route} color="#2563eb" weight={5} />
                )}

                {/* TRUCK ICON (LUCIDE) */}
                <Marker
                  position={selectedTrip.current}
                  icon={truckIcon}
                />

                {/* DESTINATION ICON */}
                <Marker
                  position={selectedTrip.destination}
                  icon={factoryIcon}
                />
              </MapContainer>
            </div>

            <div className="p-4 text-sm text-gray-600">
              ✔ Posisi mobil menggunakan icon Truck dari Lucide (SVG)
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Tracking
