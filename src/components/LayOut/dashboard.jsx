import { Outlet } from "react-router"
import AppFooter from "../other/footer"
import Sidebar from "../other/sidebar"
import AppHeader from "../other/header"
import AppAvatar from "../other/avatar"

const DashBoardLayOut = () => {
    return (
        <div className="flex min-h-screen w-screen p-2 bg-my-background text-my-primary2">

            <aside className=" w-1/9 items-center flex justify-between py-6 flex-col">
            
                <span className="flex justify-center items-center gap-2.5 text-my-primary1">
                    <img src="src/assets/hoplink-logo.png" alt="Logo" className="h-10" /> HopLink
                </span>

                <Sidebar />

                <div>
                    <AppAvatar />
                </div>

            </aside>

            <div className="border border-blue-500 w-screen">
                <header>
                    <AppHeader />
                </header>

                <main>
                    <Outlet />
                </main>

                <footer>
                    <AppFooter />
                </footer>
            </div>

        </div>
    )
}

export default DashBoardLayOut