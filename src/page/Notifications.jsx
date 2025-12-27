import { useState } from "react";
// import { useContext, useState } from "react";
import { Button } from "@/components/ui/button";
import GetAllNotification from "@/components/cards-notifications/GetAllNotification";
import SentNotification from "@/components/cards-notifications/SentNotification";

// import { Context } from "@/hooks/Context";

function Notifications() {
  const [activeTab, setActiveTab] = useState(0);
  //   const { userType, UserInfo } = useContext(Context);

  return (
    <div className="min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="max-w-9xl mx-auto">
        {/* Tabs Header */}
        <div className="flex gap-2 mb-6">
          <>
            <Button
              variant={activeTab === 0 ? "default" : "outline"}
              onClick={() => setActiveTab(0)}
              className="text-sm sm:text-base"
            >
              عرض الإشعارات
            </Button>

            <Button
              variant={activeTab === 1 ? "default" : "outline"}
              onClick={() => setActiveTab(1)}
              className="text-sm sm:text-base"
            >
              إرسال إشعار
            </Button>
          </>
        </div>

        <div>
          {activeTab === 0 && (
            <div>
              <GetAllNotification />
            </div>
          )}

          {activeTab === 1 && (
            <div>
              <SentNotification />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notifications;
