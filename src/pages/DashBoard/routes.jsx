import { Route, Routes } from "react-router"

import DashBoardLayOut from "@/components/LayOut/dashboard"
import OverView from "./OverView"

const DashBoardRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<DashBoardLayOut />}>
        <Route path="/" element={<OverView />} />
      </Route>
    </Routes>
  )
}

export default DashBoardRoutes