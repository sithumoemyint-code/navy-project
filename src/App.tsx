import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { PageLoader } from "./reusable/page-loader/PageLoader";
import { appRoutes, type AppRoute } from "./routes/appRoutes";

function renderRouterElement(route: AppRoute) {
  const Page = route.element;
  return <Page />;
}

const DashboardLayout = lazy(() =>
  import("./layouts/DashboardLayout/DashboardLayout").then((module) => ({
    default: module.DashboardLayout,
  })),
);

const Login = lazy(() =>
  import("./pages/Login/pages/Login").then((module) => ({
    default: module.Login,
  })),
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader className="min-h-svh" />}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<DashboardLayout />}>
            {/* <Route index element={<Navigate to="/overview" replace />} /> */}
            {appRoutes.map((route) =>
              route.routePath === "" ? (
                <Route
                  key={route.path}
                  index
                  element={renderRouterElement(route)}
                />
              ) : (
                <Route
                  key={route.path}
                  path={route.routePath}
                  element={renderRouterElement(route)}
                />
              ),
            )}
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
