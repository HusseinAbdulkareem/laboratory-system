import { Riple } from "react-loading-indicators";
import { PuffLoader } from "react-spinners";
import { useTheme } from "@/components/Sidebar/theme-provider.jsx";

const LoadingScreen = () => {
  const { theme } = useTheme();

  return (
    <div className="fixed top-0 right-0 w-full h-full flex items-center justify-center z-50 bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <Riple
          color={theme === "dark" ? "#fbbf24" : "#d97706"}
          size="large"
        />
        <p className="text-sm font-medium text-amber-700 dark:text-amber-400 animate-pulse">
          جاري التحميل...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
