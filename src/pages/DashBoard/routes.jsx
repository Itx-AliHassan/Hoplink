import { Route, Routes } from "react-router"

import DashBoardLayOut from "@/components/LayOut/dashboard"
import OverView from "./OverView"
import AppFooter from "@/components/other/footer"

const DashBoardRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<DashBoardLayOut />}>
          <Route path="/" element={<OverView />} />
        </Route>
      </Routes>

      <footer>
        <AppFooter />
      </footer>
    </>
  )
}

export default DashBoardRoutes