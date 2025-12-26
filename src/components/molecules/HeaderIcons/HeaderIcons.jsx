import { Map, Bell, Settings, User } from "lucide-react"

const HeaderIcons = () => {
  return (
    <ul className="flex gap-5">
      <li><Map size={30} /></li>
      <li><Bell size={30} /></li>
      <li><Settings size={30} /></li>
      <li><User size={30} /></li>
    </ul>
  )
}

export default HeaderIcons
