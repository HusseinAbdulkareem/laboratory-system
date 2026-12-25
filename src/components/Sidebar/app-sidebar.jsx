import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { LogOut, Shield } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { Context } from "@/hooks/Context";
import HandleRoutes from "@/routes";

export function AppSidebar({ ...props }) {
  const { setUserToken, removeToken } = React.useContext(Context);
  const location = useLocation();
  const allRoutes = HandleRoutes();

  const sidebarItems = allRoutes.filter(
    (route) => route.name && (route.path || route.type === "header"),
  );

  const isRouteActive = (routePath) => {
    if (!routePath) return false;

    if (routePath === "/" || routePath === "/home") {
      return location.pathname === routePath;
    }

    return (
      location.pathname === routePath ||
      location.pathname.startsWith(routePath + "/")
    );
  };

  // Handle user logout
  const handleLogout = () => {
    removeToken();
    setUserToken(null);
    window.location.href = "/login";
  };

  return (
    <Sidebar
      {...props}
      dir="rtl"
      className="border-r border-amber-600/10 dark:border-amber-500/20"
    >
      {/*  Header  */}
      <SidebarHeader className="border-b border-amber-600/10 dark:border-amber-500/20 p-[9px] bg-gradient-to-br from-amber-50/50 to-transparent dark:from-amber-950/20 dark:to-transparent">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-amber-600/10 dark:bg-amber-600/20 p-2.5 shadow-sm">
            <Shield className="h-6 w-6 text-amber-700 dark:text-amber-400" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-base font-bold text-amber-900 dark:text-amber-100 leading-tight">
              نظام مختبرات
            </h3>
            <p className="text-xs text-amber-600/70 dark:text-amber-400/70">
              وزارة الدفاع
            </p>
          </div>
        </div>
      </SidebarHeader>

      {/*  Content  */}
      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold text-amber-600 dark:text-amber-400 px-3 mb-2">
            القائمة الرئيسية
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {sidebarItems.map((item, index) => {
                // Render section header
                if (item.type === "header") {
                  return (
                    <React.Fragment key={`header-${index}`}>
                      {index > 0 && (
                        <Separator className="my-2 bg-amber-600/10" />
                      )}
                      <div className="px-3 py-2">
                        <h3 className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                          {item.name}
                        </h3>
                      </div>
                    </React.Fragment>
                  );
                }

                // Render menu item
                const Icon = item.icon;
                const active = isRouteActive(item.path);

                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      className={
                        active
                          ? "bg-amber-600 text-white hover:bg-amber-700   rounded-lg border border-amber-700 shadow-lg"
                          : "hover:bg-amber-50 dark:hover:bg-amber-900/30 rounded-lg transition-colors "
                      }
                    >
                      <Link
                        to={item.path}
                        className="flex items-center gap-3 px-3 py-2  rounded-lg"
                      >
                        {Icon && <Icon className="h-4 w-4" />}
                        <span className="font-medium text-sm">
                          {item.name}{" "}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/*  Footer  */}
      <SidebarFooter className="border-t border-amber-600/10 p-4 bg-gradient-to-t from-amber-50/30 to-transparent dark:from-amber-950/10 dark:to-transparent">
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full gap-2 border-amber-600/30 hover:bg-amber-600 hover:text-white hover:border-amber-600 dark:hover:bg-amber-700 transition-all"
        >
          <LogOut className="h-4 w-4" />
          <span className="font-semibold">تسجيل الخروج</span>
        </Button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
