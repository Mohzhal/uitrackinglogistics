import { useState } from "react"
import Header from "../../organisms/Headers/Headers"
import Sidebar from "../../organisms/Sidebar/Sidebar"

function DashboardLayout({ children }) {
  const [active, setActive] = useState(0)
  const [collapsed, setCollapsed] = useState(false)

  return (
      <div >
        <Header onToggle={() => setCollapsed(!collapsed)} />
      <Sidebar
        active={active}
        setActive={setActive}
        collapsed={collapsed}
      />

      <div
        className={`flex-1 transition-all ${
          collapsed ? "ml-20" : "ml-[16.66%]"
        }`}
      >
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}

export default DashboardLayout
