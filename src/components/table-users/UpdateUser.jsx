import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAxios } from "@/hooks/useAxios";
import { Pencil } from "lucide-react";
import { toast } from "sonner";

export default function UpdateUser({ refetch, users }) {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const axios = useAxios();
  const [formData, SetFormData] = useState({
    username: users?.username,
    fullName: users?.fullName,
    role: users?.role,
    phone: users?.rank,
    specialization: users?.specialization,
    licenseNumber: users?.licenseNumber,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    SetFormData({ ...formData, [name]: value });
  };

  const handelUpdate = async () => {
    setIsLoading(true);

    try {
      const { role: _role, ...updateData } = formData;

      const response = await axios.put(`auth/profile/${users._id}`, updateData);

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل تحديث المستخدم");
        return;
      }
      toast.success("تم تحديث المستخدم بنجاح");

      refetch();
      setOpen(false);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء تحديث المستخدم",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="flex gap-1 p-0.5">
        <button className="flex items-center hover:bg-secondary/50 w-full rounded-md">
          <Pencil className="ml-3 h-4 w-4" />
          تعديل
        </button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle>إضافة مستخدم جديد</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-6 py-4 ">
          <div className="grid gap-2">
            <Label htmlFor="username">اسم المستخدم</Label>
            <Input
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="fullName">الاسم الكامل</Label>
            <Input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              disabled
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground">
              لا يمكن تغيير الاسم الكامل بعد إنشاء المستخدم
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="phone"> الرتبة</Label>
            <Input
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="role">الدور</Label>
            <Select
              value={formData.role}
              onValueChange={(value) =>
                SetFormData({ ...formData, role: value })
              }
              disabled
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="اختر الدور" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="lab_manager">مختبر</SelectItem>
                  <SelectItem value="admin">مسؤول نظام</SelectItem>
                  <SelectItem value="superAdmin">Super Admin</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              لا يمكن تغيير الدور بعد إنشاء المستخدم
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="specialization">التخصص</Label>
            <Input
              id="specialization"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="licenseNumber">رقم الرخصة</Label>
            <Input
              id="licenseNumber"
              name="licenseNumber"
              value={formData.licenseNumber}
              onChange={handleChange}
              disabled
            />
            <p className="text-xs text-muted-foreground">
              لا يمكن تغيير رقم الرخصة بعد إنشاء المستخدم
            </p>
          </div>
        </div>
        <DialogFooter className="gap-3">
          <DialogClose asChild>
            <Button disabled={isLoading} variant="outline" type="button">
              إلغاء
            </Button>
          </DialogClose>
          <Button type="submit" onClick={handelUpdate} disabled={isLoading}>
            {isLoading ? "جاري الحفظ..." : "حفظ"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
