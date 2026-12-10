import { lazy, type ComponentType } from "react";

const Overview = lazy(() =>
  import("@/pages/Overview/pages/Overview").then((module) => ({
    default: module.Overview,
  })),
);

const PrizeItem = lazy(() =>
  import("@/pages/Prize/pages/PrizeItem").then((module) => ({
    default: module.PrizeItem,
  })),
);

const CreatePrizeItem = lazy(() =>
  import("@/pages/Prize/pages/CreatePrizeItem").then((module) => ({
    default: module.CreatePrizeItem,
  })),
);

const UpdatePrizeItem = lazy(() =>
  import("@/pages/Prize/pages/UpdatePrizeItem").then((module) => ({
    default: module.UpdatePrizeItem,
  })),
);

const PrizeItemDetail = lazy(() =>
  import("@/pages/Prize/pages/PrizeItemDetail").then((module) => ({
    default: module.PrizeItemDetail,
  })),
);

export type AppRoute = {
  path: string;
  routePath: string;
  label: string;
  end?: boolean;
  showInSidebar?: boolean;
  roles?: string[];
  element: ComponentType;
};

export const appRoutes: AppRoute[] = [
  {
    path: "/overview",
    routePath: "overview",
    label: "Stock Overview",
    end: true,
    element: Overview,
  },
  {
    path: "/prize",
    routePath: "prize",
    label: "Prize Items",
    end: true,
    element: PrizeItem,
  },
  {
    path: "/prize/new",
    routePath: "/prize/new",
    label: "New Prize Items",
    showInSidebar: false,
    element: CreatePrizeItem,
  },
  {
    path: "/prize/:prizeId/edit",
    routePath: "prize/:prizeId/edit",
    label: "Edit Prize Items",
    showInSidebar: false,
    element: UpdatePrizeItem,
  },
  {
    path: "/prize/:prizeId",
    routePath: "prize/:prizeId",
    label: "Prize Items Details",
    showInSidebar: false,
    element: PrizeItemDetail,
  },
];

export function getMenuItems() {
  return appRoutes
    .filter((route) => route.showInSidebar !== false)
    .map((route) => ({
      to: route.path,
      label: route.label,
      end: route.end,
    }));
}

export const pageMeta = Object.fromEntries(
  appRoutes.map((route) => [route.path]),
);
