import { AppSidebar } from "@/components/Sidebar/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Moon, Sun, Bell, Settings } from "lucide-react";
import { useTheme } from "@/components/Sidebar/theme-provider.jsx";
import { Button } from "@/components/ui/button";

import { Link } from "react-router-dom";
import { useContext } from "react";
import { Context } from "@/hooks/Context";
import NotificationTopBar from "../cards-notifications/NotificationTopBar";

export default function SideBar({ children }) {
  const { theme, setTheme } = useTheme();
  const { id } = useContext(Context);

  return (
    <SidebarProvider isOpen={false}>
      <SidebarInset>
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-3 border-b px-4 lg:px-6 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
          {/* زر القائمة للموبايل */}
          <div className="flex items-center gap-2">
            {/* <SidebarTrigger className="lg:hidden hover:bg-muted transition-colors" /> */}
            <Link to="/" className="text-base font-bold lg:hidden">
              نظام الإدارة
            </Link>
          </div>

          {/* الأزرار على اليمين */}
          <div className="flex items-center gap-2">
            {/* Theme toggle  */}
            <div className="hidden sm:flex items-center gap-1 rounded-lg bg-muted/50 p-1 border shadow-sm">
              <button
                className={`rounded-md p-2 transition-all duration-200 ${
                  theme === "light"
                    ? "bg-background shadow-md scale-105"
                    : "hover:bg-background/50"
                }`}
                onClick={() => setTheme("light")}
                title="الوضع الفاتح"
              >
                <Sun className="h-4 w-4" />
              </button>
              <button
                className={`rounded-md p-2 transition-all duration-200 ${
                  theme === "dark"
                    ? "bg-background shadow-md scale-105"
                    : "hover:bg-background/50"
                }`}
                onClick={() => setTheme("dark")}
                title="الوضع الداكن"
              >
                <Moon className="h-4 w-4" />
              </button>
            </div>

            {/* notification */}
            <NotificationTopBar />

            {/*  portfolio */}
            <Link to={`/portfolio/${id}`} className="hidden sm:block">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-muted transition-colors"
              >
                <Settings className="h-5 w-5" />
              </Button>
            </Link>

            <SidebarTrigger className="hidden lg:block -mr-1 rotate-180 hover:bg-muted transition-colors" />
          </div>
        </header>

        {/* المحتوى الرئيسي */}
        <div className="flex-1 overflow-auto">{children}</div>
      </SidebarInset>

      <AppSidebar side="right" />
    </SidebarProvider>
  );
}
