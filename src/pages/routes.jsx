import { Route, Routes } from "react-router"

import DashBoardRoutes from "./DashBoard/routes"
import HomeRoutes from "./Home/routes"
import NotFound from "@/components/404/NotFound"

const PageRouters = () => {
  return (
    <Routes>
      <Route path="/dashboard/*" element={<DashBoardRoutes />} />
      <Route path="/*" element={<HomeRoutes />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default PageRouters