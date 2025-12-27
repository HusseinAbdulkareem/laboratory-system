import { FetchAllNotifications } from "@/api/route";
import Error from "@/utils/Error";
import LoadingScreen from "@/utils/LoadingScreen";
import { useQuery } from "@tanstack/react-query";
import React from "react";

import DeleteIcon from "../ui/delete-icon";

function GetAllNotification() {
  const ConfigQueryNotification = FetchAllNotifications();

  const { data, isError, isLoading, refetch } = useQuery(
    ConfigQueryNotification
  );

  if (isLoading) {
    return (
      <div>
        <LoadingScreen />
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <Error />
      </div>
    );
  }

  const notifications = data?.labs || [];

  return (
    <div className="p-4" dir="rtl">
      <div className="space-y-4">
        {notifications.length === 0 ? (
          <p className="text-center text-gray-500">لا توجد إشعارات</p>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification._id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">
                  {notification.lab?.labName}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">
                    {new Date(notification.createdAt).toLocaleDateString(
                      "ar-SA",
                      {
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                  </span>

                  {/* Delete icon button */}
                  <button
                    type="button"
                    className="hover:bg-red-100 rounded-full p-1 transition-colors"
                    title="حذف الإشعار"
                  >
                    <DeleteIcon   />
                  </button>
                </div>
              </div>

              <p className="mb-3 text-gray-700">{notification.message}</p>

              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">من:</span>
                  <span>{notification.createdBy?.fullName}</span>
                  <span className="text-gray-500">
                    ({notification.createdBy?.specialization})
                  </span>
                </div>

                {notification.sendTo && (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">إلى:</span>
                    <span>{notification.sendTo?.fullName}</span>
                    <span className="text-gray-500">
                      ({notification.sendTo?.specialization})
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default GetAllNotification;
