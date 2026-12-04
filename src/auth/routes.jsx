import { Route, Routes } from "react-router";

import SignIn from "./signIN/sign-in";
import SignUp from "./signUP/sign-up";

const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="*/sign-in" element={<SignIn />} />
      <Route path="*/sign-up" element={<SignUp />} />
    </Routes>
  )
}

export default AuthRoutes