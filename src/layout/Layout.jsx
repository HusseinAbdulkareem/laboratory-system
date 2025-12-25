import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HandleRoutes from "/src/routes/index.jsx";
import LoadingScreen from "@/utils/LoadingScreen";

const SideBar = lazy(() => import("@/components/Sidebar/SideBar"));

function Layout() {
  const routes = HandleRoutes();

  return (
    <Suspense fallback={<LoadingScreen />}>
      <SideBar>
        <div className="p-6" dir="rtl">
          <Routes>
            {routes?.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<route.component />}
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </SideBar>
    </Suspense>
  );
}

export default Layout;
