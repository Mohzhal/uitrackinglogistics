import Badge from "../atoms/Badge"
import StatValue from "../atoms/StatValue"

const StatusCard = ({ title, value, color }) => (
  <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center">
    <Badge className={color}>{title}</Badge>
    <StatValue value={value} />
    <p className="text-gray-400 text-xs">QTY</p>
  </div>
)

export default StatusCard
