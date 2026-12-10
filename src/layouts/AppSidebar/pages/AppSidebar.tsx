import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { sidebarNavItem, useSidebarLogout } from "../hooks/AppSidebarUtils";
import { SidebarNavItem } from "../components/SidebarNavItems";
import { Button } from "@/reusable";
import { HiOutlineLogout, HiOutlineUserCircle } from "react-icons/hi";

export function AppSidebar() {
  const { handleLogout } = useSidebarLogout();
  const { menuItems } = sidebarNavItem();
  return (
    <Sidebar collapsible="offcanvas" className="border-sidebar-border">
      <SidebarHeader className="bg-[#464646] px-4 py-4.5">
        <div className="flex items-center">
          <img
            src="/images/navy_logo.webp"
            alt="Navy Logo"
            className="ml-[41px] w-[158px] h-[89px] shrink-0 object-contain"
          />
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-[#464646] px-2">
        <SidebarGroup className="p-2">
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">
              {menuItems.map((item) => (
                <SidebarNavItem key={item.to} {...item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-[#464646] p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full text-blue-500">
              <HiOutlineUserCircle className="size-11" />
            </div>

            <div className="flex min-w-0 flex-col">
              <span className="text-lg font-semibold text-white">Admin</span>
              <span className="text-base text-gray-200">VMY 017788</span>
            </div>
          </div>

          <Button
            type="button"
            onClick={handleLogout}
            variant="ghost"
            size="icon"
            className="size-10 shrink-0 text-white hover:bg-white/10 hover:text-white"
          >
            <HiOutlineLogout className="size-7" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
