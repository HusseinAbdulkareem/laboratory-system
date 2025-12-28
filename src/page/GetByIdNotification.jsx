import { FetchAllNotifications, FetchByIdNotifications } from "@/api/route";
import Error from "@/utils/Error";
import LoadingScreen from "@/utils/LoadingScreen";
import { useQuery } from "@tanstack/react-query";
import React, { useContext, useState } from "react";
import DeleteNotification from "@/components/cards-notifications/DeleteNotification";
import SmartPagination from "@/hooks/SmartPagination";
import { Context } from "@/hooks/Context";

function GetByIdNotification() {
  const [currentPage, setCurrentPage] = useState(1);
  const { lab } = useContext(Context);
  const labId = lab;
  const { data, isError, isLoading, refetch } = useQuery(
    FetchByIdNotifications(labId, currentPage)
  );
  console.log(labId);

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

  const pagination = data?.pagination || { total: 0, page: 1, pages: 1 };

  return (
    <div className="p-4" dir="rtl">
      <div className=" grid grid-cols-2 gap-4">
        {notifications.length === 0 ? (
          <p className="text-center text-gray-500">لا توجد إشعارات</p>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification._id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2 text-center font-medium">
                <h3 className="font-bold text-lg">
                  {notification.lab?.labName}
                </h3>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {notification?.createdAt
                      ? new Date(notification.createdAt).toLocaleDateString(
                          "ar-IQ"
                        )
                      : "-"}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {notification?.createdAt
                      ? new Date(notification.createdAt).toLocaleTimeString(
                          "ar-IQ",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )
                      : ""}
                  </span>
                </div>
              </div>
              <p className="mb-3 text-gray-600 dark:text-gray-400">
                {notification.message}
              </p>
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

              <div className=" mt-4">
                {/* Delete modal */}
                <DeleteNotification data={notification} refetch={refetch} />
              </div>
            </div>
          ))
        )}
      </div>
      {/* Pagination  */}
      <div className="flex justify-center mt-8">
        <SmartPagination
          totalPages={pagination.pages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default GetByIdNotification;
