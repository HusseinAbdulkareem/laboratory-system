import { AppSidebar } from "@/components/Sidebar/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/Sidebar/theme-provider.jsx";

export default function SideBar({ children }) {
  const { theme, setTheme } = useTheme();

  return (
    <SidebarProvider defaultOpen={false}>
      <SidebarInset>
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b border-amber-600/10 dark:border-amber-500/20 px-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          {/* Theme toggle  */}
          <div className="flex items-center gap-1 rounded-lg bg-amber-600/5 dark:bg-amber-600/10 p-1 border border-amber-600/10 dark:border-amber-500/20">
            <button
              className={`rounded-md p-2 transition-all duration-200 ${
                theme === "light"
                  ? "bg-amber-600 text-white shadow-sm"
                  : "hover:bg-amber-50 dark:hover:bg-amber-900/30 text-muted-foreground hover:text-amber-900 dark:hover:text-amber-100"
              }`}
              onClick={() => setTheme("light")}
            >
              <Sun className="h-4 w-4" />
            </button>
            <button
              className={`rounded-md p-2 transition-all duration-200 ${
                theme === "dark"
                  ? "bg-amber-600 text-white shadow-sm"
                  : "hover:bg-amber-50 dark:hover:bg-amber-900/30 text-muted-foreground hover:text-amber-900 dark:hover:text-amber-100"
              }`}
              onClick={() => setTheme("dark")}
            >
              <Moon className="h-4 w-4" />
            </button>
          </div>

          <SidebarTrigger className="-mr-1 ml-auto rotate-180 hover:bg-amber-50 dark:hover:bg-amber-900/30 rounded-lg transition-all duration-200 text-amber-700 dark:text-amber-400" />
        </header>
        <div className="flex-1 overflow-auto">{children}</div>
      </SidebarInset>
      <AppSidebar side="right" />
    </SidebarProvider>
  );
}
