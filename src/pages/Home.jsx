import DashboardLayout from "../components/templates/DashboardLayout/DashboardLayout"
import StatusCards from "../components/organisms/StatusCards"
import DeliveryStatusChart from "../components/organisms/DeliveryStatusChart"
import TopDeliveryRoutes from "../components/organisms/TopDeliveryRoutes"
import TripOverview from "../components/organisms/TripOverview"

const Home = () => {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-gray-800">
        Current Status
      </h1>

      <StatusCards />

      <div className="grid grid-cols-3 gap-3 mt-4">
        <DeliveryStatusChart />
        <TopDeliveryRoutes />
        <TripOverview />

        <div className="col-span-2 bg-white rounded-lg shadow-sm flex items-center justify-center text-gray-400 text-sm">
          Future Map / Table Area
        </div>
      </div>
    </>
  )
}

export default Home
