import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useAxios } from "@/hooks/useAxios";
import { FetchUsersSelect } from "@/api/route";

export default function AddNotification({ refetch }) {
  const axios = useAxios();
  const { data: usersData, isLoading: isLoadingUsers } = useQuery(
    FetchUsersSelect()
  );
  const users = usersData?.users || [];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [message, setMessage] = useState("");

  const handleUserToggle = (userId) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(users.map((user) => user._id));
    }
  };

  const validateForm = () => {
    if (selectedUsers.length === 0) {
      toast.error("يرجى اختيار مستلم واحد على الأقل");
      return false;
    }

    if (!message.trim()) {
      toast.error("يرجى إدخال رسالة الإشعار");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post("notifcation", {
        sendTo: selectedUsers,
        message: message.trim(),
      });

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل إرسال الإشعار");
        return;
      }

      toast.success("تم إرسال الإشعار بنجاح");

      // Reset form
      setSelectedUsers([]);
      setMessage("");

      // Refetch notifications list
      if (refetch) {
        refetch();
      }
    } catch (error) {
      console.error("Error sending notification:", error);
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء إرسال الإشعار"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedUsers([]);
    setMessage("");
  };

  const isFormDisabled = isSubmitting || isLoadingUsers;
  const isAllSelected =
    users.length > 0 && selectedUsers.length === users.length;

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="border rounded-lg shadow-sm p-6" dir="rtl">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold">إرسال إشعار جديد</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-6">
            {/* Users Selection Section */}
            <div className="grid gap-3">
              <div className="flex items-center justify-between">
                <Label>إرسال إلى ({selectedUsers.length} محدد)</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleSelectAll}
                  disabled={isFormDisabled || users.length === 0}
                  aria-label={
                    isAllSelected
                      ? "إلغاء تحديد جميع المستخدمين"
                      : "تحديد جميع المستخدمين"
                  }
                >
                  {isAllSelected ? "إلغاء تحديد الكل" : "تحديد الكل"}
                </Button>
              </div>

              <div className="border rounded-lg p-4 max-h-60 overflow-y-auto">
                {isLoadingUsers ? (
                  <div className="flex items-center justify-center py-8">
                    <span className="h-6 w-6 border-2 border-current border-r-transparent rounded-full animate-spin" />
                    <span className="mr-2 text-sm text-muted-foreground">
                      جارِ تحميل المستخدمين...
                    </span>
                  </div>
                ) : users.length > 0 ? (
                  <div className="space-y-3">
                    {users.map((user) => (
                      <div
                        key={user._id}
                        className="flex items-center space-x-2 space-x-reverse"
                      >
                        <Checkbox
                          id={user._id}
                          checked={selectedUsers.includes(user._id)}
                          onCheckedChange={() => handleUserToggle(user._id)}
                          disabled={isFormDisabled}
                          aria-label={`اختيار ${user.fullName}`}
                        />
                        <label
                          htmlFor={user._id}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex-1"
                        >
                          {user.fullName} - {user.role}
                        </label>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    لا يوجد مستخدمين
                  </p>
                )}
              </div>
            </div>

            {/* Message Section */}
            <div className="grid gap-3">
              <Label htmlFor="message">الرسالة</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="ادخل نص الإشعار"
                className="resize-none h-40"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={isFormDisabled}
                aria-required="true"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center gap-3 mt-6">
            <Button
              type="submit"
              disabled={isFormDisabled}
              aria-label="إرسال الإشعار"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 border-2 border-current border-r-transparent rounded-full animate-spin ml-2" />
                  جارِ الإرسال...
                </>
              ) : (
                "إرسال الإشعار"
              )}
            </Button>

            <Button
              type="button"
              onClick={handleReset}
              disabled={isFormDisabled}
              variant="outline"
              aria-label="إعادة تعيين النموذج"
            >
              إعادة تعيين
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
