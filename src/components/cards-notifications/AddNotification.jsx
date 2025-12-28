import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAxios } from "@/hooks/useAxios";
import { FetchUsersSelect } from "@/api/route";

import { Textarea } from "../ui/textarea";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";

export default function AddNotification({ refetch }) {
  const { data: usersData } = useQuery(FetchUsersSelect());
  const users = usersData?.users || [];
  const [isLoading, setIsLoading] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [formData, setFormData] = useState({
    message: "",
  });
  const axios = useAxios();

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

  const handelSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (selectedUsers.length === 0) {
      toast.error("يرجى اختيار مستلم واحد على الأقل");
      return;
    }

    if (!formData.message.trim()) {
      toast.error("يرجى إدخال رسالة الإشعار");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post("notifcation", {
        sendTo: selectedUsers,
        message: formData.message,
      });

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل إرسال الإشعار");
        return;
      }
      toast.success("تم إرسال الإشعار بنجاح");
      refetch();
      setSelectedUsers([]);
      setFormData({ message: "" });
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء إرسال الإشعار"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedUsers([]);
    setFormData({ message: "" });
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="border rounded-lg shadow-sm p-6" dir="rtl">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold">إرسال إشعار جديد</h2>
        </div>

        <form onSubmit={handelSubmit}>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <div className="flex items-center justify-between">
                <Label>إرسال إلى ({selectedUsers.length} محدد)</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleSelectAll}
                  disabled={isLoading || users.length === 0}
                >
                  {selectedUsers.length === users.length
                    ? "إلغاء تحديد الكل"
                    : "تحديد الكل"}
                </Button>
              </div>
              <div className="border   rounded-lg p-4 max-h-60 overflow-y-auto">
                {users && users.length > 0 ? (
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
                          disabled={isLoading}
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
                  <p className="text-sm text-muted-foreground text-center">
                    لا يوجد مستخدمين
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="message">الرسالة</Label>
              <Textarea
                placeholder="ادخل نص الإشعار"
                id="message"
                className="resize-none h-40"
                name="message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="flex justify-between items-center gap-3 mt-6">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="h-4 w-4 border-2 border-current border-r-transparent rounded-full animate-spin ml-2" />
                  جارِ الإرسال...
                </>
              ) : (
                <>إرسال الإشعار</>
              )}
            </Button>

            <Button
              type="button"
              onClick={handleReset}
              disabled={isLoading}
              variant="outline"
            >
              إعادة تعيين
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
