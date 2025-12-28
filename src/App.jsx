import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import DashboardLayout from "./components/templates/DashboardLayout/DashboardLayout"

import Home from "./pages/Home"
import Deliveries from "./pages/Deliveries"
import Trips from "./pages/Trips"
import Tracking from "./pages/Tracking"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard Layout (NO PATH) */}
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/deliveries" element={<Deliveries />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/tracking" element={<Tracking />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
