import { useMemo, useState } from "react";
import { Outlet, useLocation } from "react-router";
import Sidebar from "../components/dashboard/Sidebar.jsx";
import Topbar from "../components/dashboard/Topbar.jsx";
import CreateLinkModal from "../components/links/CreateLinkModal.jsx";
import useLinks from "../hooks/useLinks.jsx";

const routeMetadata = [
  { match: /^\/dashboard/, title: "Dashboard", breadcrumb: "Overview" },
  { match: /^\/links/, title: "My Links", breadcrumb: "Link Ledger" },
  { match: /^\/analytics\/.+/, title: "Link Analytics", breadcrumb: "Analytics / Detail" },
  { match: /^\/analytics/, title: "Analytics", breadcrumb: "Analytics" },
  { match: /^\/settings/, title: "Settings", breadcrumb: "Account & Profile" },
];

export default function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { createModalOpen, openCreateModal, closeCreateModal } = useLinks();

  const meta = useMemo(() => {
    const found = routeMetadata.find((entry) => entry.match.test(location.pathname));
    return found || { title: "Workspace", breadcrumb: "Hoplink" };
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen bg-[#090B0A] text-[#F5F5F5]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={meta.title}
          breadcrumb={meta.breadcrumb}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onCreateLink={openCreateModal}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 focus:outline-none sm:px-6 lg:px-8 lg:py-8"
        >
          <Outlet />
        </main>
      </div>

      <CreateLinkModal open={createModalOpen} onClose={closeCreateModal} />
    </div>
  );
}
