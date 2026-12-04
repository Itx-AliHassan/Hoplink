import { Route, Routes } from "react-router"

import AuthRoutes from "./auth/routes"
import PagesRoutes from "./pages/routes"

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="auth/*" element={<AuthRoutes />} />
      <Route path="/*" element={<PagesRoutes />} />
    </Routes>
  )
}

export default AppRoutes