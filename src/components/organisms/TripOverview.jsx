import TripOverviewItem from "../molecules/TripOverviewItem"

const TripOverview = () => (
  <div className="bg-white rounded-lg shadow-sm p-4">
    <h2 className="text-sm font-semibold text-gray-800">Trip Overview</h2>
    <div className="mt-3 space-y-2 text-sm">
      <TripOverviewItem label="Ongoing Trips" value="21" />
      <TripOverviewItem label="Route Categories" value="12" />
      <TripOverviewItem
        label="Issues Reported"
        value="2"
        valueColor="text-red-600"
      />
    </div>
  </div>
)

export default TripOverview
