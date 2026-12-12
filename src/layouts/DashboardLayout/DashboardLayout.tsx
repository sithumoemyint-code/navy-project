import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PageLoader } from "@/reusable/page-loader/PageLoader";
import {AppSidebar} from "../AppSidebar/pages/AppSidebar";
import {AppTopbar} from "../AppTopbar/pages/AppTopbar";

export function DashboardLayout() {
  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen>
        <AppSidebar />
        <SidebarInset className="]">
          <AppTopbar />
          <main className="min-w-0 flex-1 overflow-auto p-4">
            <Suspense fallback={<PageLoader className="h-full" />}>
              <Outlet />
            </Suspense>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
