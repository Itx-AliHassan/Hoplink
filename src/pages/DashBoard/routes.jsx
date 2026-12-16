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
          <Route path="/links" element={<h2>Links</h2>} />
          <Route path="/analytics" element={<h2>analytics</h2>} />
          <Route path="/setting" element={<h2>setting</h2>} />
        </Route>
      </Routes>

      <footer>
        <AppFooter />
      </footer>
    </>
  )
}

export default DashBoardRoutes