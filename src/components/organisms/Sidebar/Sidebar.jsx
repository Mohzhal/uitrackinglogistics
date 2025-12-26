import SidebarItem from "../../molecules/SidebarItem/SidebarItem"
import {
  LayoutDashboard,
  Truck,
  Route,
  LocateFixed,
  Database,
  BadgeCheck,
  BarChart3,
  Wallet,
  Users,
  Settings,
} from "lucide-react"

const menuList = [
  { icon: <LayoutDashboard size={30} />, title: "Dashboard" },
  { icon: <Truck size={30} />, title: "Deliveries" },
  { icon: <Route size={30} />, title: "Trips" },
  { icon: <LocateFixed size={30} />, title: "Tracking" },
  { icon: <Database size={30} />, title: "Master Data" },
  { icon: <BadgeCheck size={30} />, title: "Verification" },
  { icon: <BarChart3 size={30} />, title: "Reports" },
  { icon: <Wallet size={30} />, title: "Finance" },
  { icon: <Users size={30} />, title: "Users & Roles" },
  { icon: <Settings size={30} />, title: "Settings" },
]

const Sidebar = ({ active, setActive, collapsed }) => {
  return (
    <aside
      className={`
        bg-gray-400 h-screen fixed transition-all duration-300
        ${collapsed ? "w-20" : "w-1/6"}
      `}
    >
      <ul className="flex flex-col gap-6 mt-9 p-4">
        {menuList.map((menu, index) => (
          <SidebarItem
            key={index}
            icon={menu.icon}
            title={menu.title}
            active={active === index}
            collapsed={collapsed}
            onClick={() => setActive(index)}
          />
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar
