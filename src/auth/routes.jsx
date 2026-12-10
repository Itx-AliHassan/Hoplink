import { Route, Routes } from "react-router"

import AppSignIn from "./sign-in/sign-in"
import AppSignUp from "./sign-up/sign-up"
import NotFound from "@/components/404/NotFound"

const AuthRoutes = () => {
    return (
        <Routes>
            <Route path="/sign-in" element={<AppSignIn />} />
            <Route path="/sign-up" element={<AppSignUp />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default AuthRoutes