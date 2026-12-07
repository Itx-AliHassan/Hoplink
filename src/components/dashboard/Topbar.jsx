import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Link } from "react-router";
import Button from "../common/Button.jsx";
import ProfileMenu from "./ProfileMenu.jsx";

export default function Topbar({
  title,
  breadcrumb,
  onOpenMobileMenu,
  onCreateLink,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#26332B] bg-[#090B0A]/90 backdrop-blur-md">
      <div className="flex min-h-[68px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#26332B] bg-[#111613] text-[#F5F5F5] hover:border-[#22C55E]/50 lg:hidden"
          >
            <MenuRoundedIcon fontSize="small" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-[#A1A1AA]">
              <Link to="/dashboard" className="hover:text-[#A1A1AA]">
                Workspace
              </Link>
              {breadcrumb && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="truncate text-[#A1A1AA]">{breadcrumb}</span>
                </>
              )}
            </div>
            <h1 className="truncate text-lg font-semibold tracking-tight text-[#F5F5F5] sm:text-xl">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            onClick={onCreateLink}
            icon={<AddRoundedIcon sx={{ fontSize: 18 }} />}
            className="min-h-[40px] px-3.5 text-xs sm:text-sm"
          >
            <span className="hidden sm:inline">Create Link</span>
            <span className="sm:hidden">New</span>
          </Button>
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}
