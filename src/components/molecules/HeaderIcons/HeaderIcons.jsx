import { Map, Bell, Settings, User } from "lucide-react"

const HeaderIcons = () => {
  return (
    <ul className="flex gap-5">
      <li><Map size={18} /></li>
      <li><Bell size={18} /></li>
      <li><Settings size={18} /></li>
      <li><User size={18} /></li>
    </ul>
  )
}

export default HeaderIcons
