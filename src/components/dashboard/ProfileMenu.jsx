import { UserButton } from "@clerk/react";
import { useClerkConfig } from "../../context/contexts.jsx";
import useUserProfile from "../../hooks/useUser.jsx";

const clerkUserButtonAppearance = {
  variables: {
    colorPrimary: "#22C55E",
    colorBackground: "#171D19",
    colorText: "#F5F5F5",
    colorTextSecondary: "#A1A1AA",
    colorDanger: "#EF4444",
    borderRadius: "0.75rem",
    fontFamily: "Inter, sans-serif",
  },
  elements: {
    userButtonPopoverCard: "border border-[#26332B] bg-[#171D19]",
    userButtonAvatarBox: "h-9 w-9 border border-[#26332B]",
  },
};

export default function ProfileMenu() {
  const { isConfigured } = useClerkConfig();
  const { clerkUser, backendUser } = useUserProfile();

  const fullName =
    [backendUser?.firstName || clerkUser?.firstName, backendUser?.lastName || clerkUser?.lastName]
      .filter(Boolean)
      .join(" ") || "Hoplink Account";

  const email =
    backendUser?.email ||
    clerkUser?.primaryEmailAddress?.emailAddress ||
    "";

  if (!isConfigured) {
    return (
      <div className="flex items-center gap-2.5 rounded-xl border border-[#26332B] bg-[#111613] px-3 py-1.5">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#22C55E]/15 text-xs font-semibold text-[#22C55E]">
          HL
        </span>
        <div className="hidden text-left sm:block">
          <p className="text-xs font-medium text-[#F5F5F5]">Guest Preview</p>
          <p className="text-[11px] text-[#A1A1AA]">Clerk key not set</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right md:block">
        <p className="max-w-[160px] truncate text-xs font-medium text-[#F5F5F5]">{fullName}</p>
        {email && (
          <p className="max-w-[160px] truncate text-[11px] text-[#A1A1AA]">{email}</p>
        )}
      </div>
      <UserButton
        appearance={clerkUserButtonAppearance}
        afterSignOutUrl="/"
        userProfileUrl="/settings"
      />
    </div>
  );
}
