import DashboardLayout from "../../components/templates/DashboardLayout/DashboardLayout"

import { useMemo } from "react"
import Home from "../Home"
import Deliveries from "../Deliveries"

const Dashboard = () => {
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
    () => ({ getValue: (datum) => datum.status }),
    []
  )

  const secondaryAxes = useMemo(
    () => [
      {
        getValue: (datum) => datum.value,
        elementType: "bar",
        barPadding: 0.2,
        bandPadding: 0.25,
      },
    ],
    []
  )

  return (
    <DashboardLayout>
     <Home />
     <Deliveries />
    </DashboardLayout>
  )
}

export default Dashboard
