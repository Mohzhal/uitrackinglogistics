import StatusCard from "../molecules/StatusCard"

const StatusCards = () => {
  const items = [
    { title: "Active", value: 21, color: "bg-green-100 text-green-700" },
    { title: "Pending", value: 8, color: "bg-yellow-100 text-yellow-700" },
    { title: "Verifications", value: 12, color: "bg-blue-100 text-blue-700" },
    { title: "Notifications", value: 12, color: "bg-purple-100 text-purple-700" },
    { title: "Teams", value: 4, color: "bg-gray-100 text-gray-700" },
  ]

  return (
    <div className="grid grid-cols-5 gap-3 mt-4">
      {items.map((item, i) => (
        <StatusCard key={i} {...item} />
      ))}
    </div>
  )
}

export default StatusCards
