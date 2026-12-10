import { useSidebarNavItem } from "../hooks/AppSidebarUtils";
import { cn } from "@/lib/utils";
import { Typography } from "@/reusable/typography/Typography";
import { NavLink } from "react-router-dom";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

export function SidebarNavItem({
  to,
  label,
  end,
}: {
  to: string;
  label: string;
  end?: boolean;
}) {
  const { isActive, isMobile, setOpenMobile } = useSidebarNavItem(to, end);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={
          <NavLink
            to={to}
            end={end}
            onClick={() => isMobile && setOpenMobile(false)}
          />
        }
        isActive={isActive}
        className={cn(
          "h-10 gap-3 rounded-xl border border-transparent px-3 text-[16px] font-semibold text-[#FFFFFF] hover:border-[#626263] hover:text-[#FFFFFF]",
          isActive &&
            "bg-[#626262] font-semibold hover:border-[#626262] hover:text-[#FFFFFF]",
        )}
      >
        <Typography
          className={cn(
            "text-base",
            isActive
              ? "font-semibold text-[#FFFFFF]"
              : "font-normal text-[#E6E3E3]",
          )}
        >
          {label}
        </Typography>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
