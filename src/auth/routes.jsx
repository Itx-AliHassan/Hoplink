import { Navigate, Route, Routes } from "react-router";

import MySignIn from "./signIN/sign-in";
import MySignUp from "./signUP/sign-up";

const AuthRoutes = () => {


  return (
    <Routes>
      <Route path="/sign-in" element={<MySignIn />} />
      <Route path="/sign-up" element={<MySignUp />} />

      <Route path="/" element={<Navigate to="/auth/sign-in" replace />} />
    </Routes>
  )
}

export default AuthRoutes