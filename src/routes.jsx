import { Route, Routes } from "react-router"

import AuthRoutes from "./auth/routes"
import PageRouter from "./pages/routes"
import NotFound from "./components/404/NotFound"

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/auth" element={<AuthRoutes />} />
            <Route path="/" element={<PageRouter />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default AppRoutes