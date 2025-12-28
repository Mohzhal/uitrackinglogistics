import { Chart } from "react-charts"
import { useMemo } from "react"
import SectionHeader from "../molecules/SectionHeader"

const DeliveryStatusChart = () => {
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

  const primaryAxis = useMemo(() => ({ getValue: (d) => d.status }), [])
  const secondaryAxes = useMemo(
    () => [{ getValue: (d) => d.value, elementType: "bar" }],
    []
  )

  return (
    <div className="col-span-2 bg-white rounded-lg shadow-sm p-4">
      <SectionHeader title="Delivery Status" />
      <div className="mt-3 h-[240px]">
        <Chart options={{ data, primaryAxis, secondaryAxes }} />
      </div>
    </div>
  )
}

export default DeliveryStatusChart
