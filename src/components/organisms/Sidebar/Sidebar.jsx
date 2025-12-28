import { NavLink } from "react-router-dom"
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
  { title: "Dashboard", icon: LayoutDashboard, path: "/" },
  { title: "Deliveries", icon: Truck, path: "/deliveries" },
  { title: "Trips", icon: Route, path: "/trips" },
  { title: "Tracking", icon: LocateFixed, path: "/tracking" },
  { title: "Master Data", icon: Database, path: "/master-data" },
  { title: "Verification", icon: BadgeCheck, path: "/verification" },
  { title: "Reports", icon: BarChart3, path: "/reports" },
  { title: "Finance", icon: Wallet, path: "/finance" },
  { title: "Users & Roles", icon: Users, path: "/users" },
  { title: "Settings", icon: Settings, path: "/settings" },
]

const Sidebar = ({ collapsed }) => {
  return (
    <aside
      className={`
        fixed left-0 top-16 z-40
        bg-gray-400
        h-[calc(100vh-4rem)]
        transition-all duration-300
        ${collapsed ? "w-20" : "w-1/6"}
      `}
    >
      <ul className="flex flex-col gap-2 p-4">
        {menuList.map((menu, i) => {
          const Icon = menu.icon

          return (
            <NavLink
              key={i}
              to={menu.path}
              className={({ isActive }) =>
                `
                flex items-center gap-3 p-3 rounded-lg text-sm
                ${
                  isActive
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-300"
                }
              `
              }
            >
              <Icon size={15} />
              {!collapsed && menu.title}
            </NavLink>
          )
        })}
      </ul>
    </aside>
  )
}

export default Sidebar