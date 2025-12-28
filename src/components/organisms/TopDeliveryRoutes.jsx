import { Camera, CarIcon, CheckLine, Info, MapPinPlus, StretchVertical } from "lucide-react"
import IconButton from "../atoms/IconButton"
import SectionHeader from "../molecules/SectionHeader"

const icons = [MapPinPlus, Camera, Info, CheckLine, StretchVertical, CarIcon]

const TopDeliveryRoutes = () => (
  <div className="bg-white rounded-lg shadow-sm p-4">
    <SectionHeader title="Top Delivery Routes" />
    <div className="grid grid-cols-3 gap-3 mt-3">
      {icons.map((Icon, i) => (
        <IconButton key={i} icon={Icon} />
      ))}
    </div>
  </div>
)

export default TopDeliveryRoutes
