import { Outlet } from "react-router";
import Navbar from "../components/landing/Navbar.jsx";
import Footer from "../components/landing/Footer.jsx";

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090B0A] text-[#F5F5F5]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
