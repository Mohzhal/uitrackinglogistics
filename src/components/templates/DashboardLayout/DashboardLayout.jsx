import { Outlet } from "react-router-dom"
import Sidebar from "../../organisms/Sidebar/Sidebar"
import Header from "../../organisms/Headers/Headers"
import { useState } from "react"

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="min-h-screen  bg-gray-100">
      <Header onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex">
        <Sidebar collapsed={collapsed} />
        <main
          className={`
            transition-all p-6
            ${collapsed ? "ml-20" : "ml-[16.666%]"}
            pt-6
            w-full
          `}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout