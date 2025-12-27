import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function NotificationTopBar() {
  return (
    <Link to="/notifications">
      <Button
        variant="ghost"
        size="icon"
        className="hover:bg-muted transition-colors relative"
      >
        <Bell className="h-5 w-5" />
      </Button>
    </Link>
  );
}
