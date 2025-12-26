import DashboardLayout from "../../components/templates/DashboardLayout/DashboardLayout"
import { Chart } from "react-charts"
import { useMemo } from "react"
import {
  Camera,
  CarIcon,
  CheckLine,
  Info,
  MapPinPlus,
  StretchVertical,
} from "lucide-react"

const Dashboard = () => {
  // ===============================
  // CHART DATA
  // ===============================
  const data = useMemo(
    () => [
      {
        label: "Delivery Status",
        data: [
          { status: "On Time", value: 180 },
          { status: "In Transit", value: 120 },
          { status: "Delayed", value: 60 },
          { status: "Completed", value: 240 },
        ],
      },
    ],
    []
  )

  const primaryAxis = useMemo(
    () => ({
      getValue: (datum) => datum.status,
    }),
    []
  )

  const secondaryAxes = useMemo(
    () => [
      {
        getValue: (datum) => datum.value,
        elementType: "bar",
        barPadding: 0.25,
        bandPadding: 0.3,
      },
    ],
    []
  )

  // ===============================
  // RENDER
  // ===============================
  return (
    <DashboardLayout>
      {/* HEADER */}
      <h1 className="text-4xl font-bold tracking-tight text-gray-800">
        Current Status
      </h1>

      {/* STATUS CARDS */}
      <div className="grid grid-cols-5 gap-4 mt-6">
        {[
          { title: "Active", value: 21, color: "bg-green-100 text-green-700" },
          { title: "Pending", value: 8, color: "bg-yellow-100 text-yellow-700" },
          {
            title: "Verifications",
            value: 12,
            color: "bg-blue-100 text-blue-700",
          },
          {
            title: "Notifications",
            value: 12,
            color: "bg-purple-100 text-purple-700",
          },
          { title: "Teams", value: 4, color: "bg-gray-100 text-gray-700" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center justify-center"
          >
            <span
              className={`px-4 py-1 rounded-full text-sm font-semibold ${item.color}`}
            >
              {item.title}
            </span>
            <h2 className="text-4xl font-bold mt-4 text-gray-800">
              {item.value}
            </h2>
            <p className="text-gray-400 text-sm mt-1">QTY</p>
          </div>
        ))}
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        {/* DELIVERY STATUS CHART */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Delivery Status
          </h2>

          <div className="mt-6 h-[320px]">
            <Chart
              options={{
                data,
                primaryAxis,
                secondaryAxes,
                theme: {
                  axis: {
                    stroke: "#374151",
                    tickLabel: { fill: "#374151" },
                  },
                  grid: {
                    stroke: "#E5E7EB",
                  },
                },
              }}
            />
          </div>
        </div>

        {/* TOP DELIVERY ROUTES */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Top Delivery Routes
          </h2>

          <div className="grid grid-cols-3 gap-4 mt-4">
            {[MapPinPlus, Camera, Info, CheckLine, StretchVertical, CarIcon].map(
              (Icon, i) => (
                <button
                  key={i}
                  className="h-24 rounded-xl bg-gray-900 flex items-center justify-center text-white hover:bg-gray-800 transition"
                >
                  <Icon size={36} />
                </button>
              )
            )}
          </div>
        </div>

        {/* TRIP OVERVIEW */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Trip Overview
          </h2>

          <div className="mt-4 space-y-4">
            <div className="flex justify-between text-gray-600">
              <span>Ongoing Trips</span>
              <span className="font-semibold text-gray-800">21</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Route Categories</span>
              <span className="font-semibold text-gray-800">12</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Issues Reported</span>
              <span className="font-semibold text-red-600">2</span>
            </div>
          </div>
        </div>

        {/* PLACEHOLDER (MAP / TABLE NEXT FEATURE) */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-400">
          Future Map / Table Area
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard
