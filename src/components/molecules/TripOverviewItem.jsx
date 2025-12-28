const TripOverviewItem = ({ label, value, valueColor = "text-gray-800" }) => (
  <div className="flex justify-between text-gray-600">
    <span>{label}</span>
    <span className={`font-semibold ${valueColor}`}>{value}</span>
  </div>
)

export default TripOverviewItem
