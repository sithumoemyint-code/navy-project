import { useSidebar } from "@/components/ui/sidebar";
import { getMenuItems } from "@/routes/appRoutes";
import { useMatch, useNavigate } from "react-router-dom";

const sidebarNavItem = () => {
  const menuItems = getMenuItems();
  return { menuItems };
};

const useSidebarNavItem = (to: string, end?: boolean) => {
  const match = useMatch({ path: to, end: end ?? false });
  const isActive = !!match;
  const { isMobile, setOpenMobile } = useSidebar();

  return { isActive, isMobile, setOpenMobile };
};

const useSidebarLogout = () => {
  const navigate = useNavigate();
  const { isMobile, setOpenMobile } = useSidebar();

  function handleLogout() {
    if (isMobile) setOpenMobile(false);
    navigate("/login", { replace: true });
  }

  return { handleLogout };
};

export { useSidebarLogout, useSidebarNavItem, sidebarNavItem };
