import EmptyState from "@/utils/EmptyState";
import React from "react";

function SentNotification() {
  return (
    <div className=" h-screen flex items-center justify-center" dir="rtl">
      <EmptyState message="لا توجد إشعارات مرسلة بعد" />
    </div>
  );
}

export default SentNotification;
