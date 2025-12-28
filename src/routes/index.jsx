import { lazy, useContext } from "react";

import {
  ReceiptPoundSterling,
  StampIcon,
  Users2,
  Home,
  FlaskConical,
  Bell,
} from "lucide-react";
import { Context } from "@/hooks/Context";
import GetByIdNotification from "@/page/GetByIdNotification";
const Notifications = lazy(() => import("@/page/Notifications"));

// Lazy load all components
const Samples = lazy(() => import("@/page/Samples"));
const Results = lazy(() => import("@/page/Results"));
const Users = lazy(() => import("@/page/Users"));
const SamplesById = lazy(() => import("@/page/SamplesById"));
const ResultsById = lazy(() => import("@/page/ResultsById"));
const HomePage = lazy(() => import("@/page/HomePage"));
const Labs = lazy(() => import("../page/Labs"));
const HandleRoutes = () => {
  const { userType } = useContext(Context);

  if (userType === "superAdmin")
    return [
      {
        path: "/",
        component: HomePage,
        icon: Home,
        name: "الصفحة الرئيسية",
      },

      {
        type: "header",
        name: "الرئيسية المختبر  ",
      },
      {
        path: "/labs",
        component: Labs,
        icon: FlaskConical,
        name: "المختبرات",
      },

      {
        path: "/samples",
        component: Samples,
        icon: StampIcon,
        name: "العينات",
      },
      {
        path: "/results",
        component: Results,
        icon: ReceiptPoundSterling,
        name: "النتائج",
      },

      {
        type: "header",
        name: " المختبر الفرعي",
      },
      {
        path: "/samplesById",
        component: SamplesById,
        icon: StampIcon,
        name: "عينات المختبر الفرعي",
      },
      {
        path: "/resultsById",
        component: ResultsById,
        icon: ReceiptPoundSterling,
        name: "نتائج المختبر الفرعي",
      },

      {
        type: "header",
        name: "  الاشعارات",
      },

      {
        path: "/notifications",
        component: Notifications,
        icon: Bell,
        name: "اشعارات النظام",
      },

      // {
      //   path: "/notificationById",
      //   component: GetByIdNotification,
      //   icon: Bell,
      //   name: "اشعارات المختبر الفرعي",
      // },
      {
        type: "header",
        name: " مستخدمين النظام",
      },
      {
        path: "/users",
        component: Users,
        icon: Users2,
        name: "المستخدمين",
      },
    ];

  if (userType === "admin")
    return [
      {
        type: "header",
        name: "الرئيسية المختبر ",
      },
      {
        path: "/labs",
        component: Labs,
        icon: FlaskConical,
        name: "المختبرات",
      },

      {
        path: "/samples",
        component: Samples,
        icon: StampIcon,
        name: "العينات",
      },
      {
        path: "/results",
        component: Results,
        icon: ReceiptPoundSterling,
        name: "النتائج",
      },
      {
        path: "/users",
        component: Users,
        icon: Users2,
        name: "المستخدمين",
      },
    ];

  if (userType === "lab_manager")
    return [
      {
        path: "/samplesById",
        component: SamplesById,
        icon: StampIcon,
        name: "عينات المختبر الفرعي",
      },
      {
        path: "/resultsById",
        component: ResultsById,
        icon: ReceiptPoundSterling,
        name: "نتائج المختبر الفرعي",
      },
    ];

  return [];
};

export default HandleRoutes;
