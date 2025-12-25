import React, { useEffect, useState } from "react";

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
import { toast } from "sonner";

export default function AddUser({ refetch }) {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const axios = useAxios();
  const [formData, SetFormData] = useState({
    username: "",
    fullName: "",
    rank: "",
    role: "",
    specialization: "",
    licenseNumber: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    SetFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    if (!open) {
      SetFormData({
        username: "",
        fullName: "",
        rank: "",
        role: "",
        specialization: "",
        licenseNumber: "",
        password: "",
      });
    }
  }, [open]);
  const handelSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.username.trim()) {
      toast.error("يرجى إدخال اسم المستخدم");
      return;
    }

    if (!formData.fullName.trim()) {
      toast.error("يرجى إدخال الاسم الكامل");
      return;
    }

    if (!formData.role) {
      toast.error("يرجى اختيار الدور");
      return;
    }

    if (!formData.password.trim()) {
      toast.error("يرجى إدخال كلمة المرور");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post("auth/register", formData);

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل اضافة مستخدم");
        return;
      }
      toast.success("تم اضافة المستخدم  بنجاح");

      refetch();
      setOpen(false);
      SetFormData({
        username: "",
        fullName: "",
        rank: "",
        role: "",
        specialization: "",
        licenseNumber: "",
        password: "",
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء اضافة مستخدم"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full gap-2 border-amber-600/30 hover:bg-amber-600 hover:text-white hover:border-amber-600 dark:hover:bg-amber-700 transition-all"
        >
          <span>إضافة مستخدم جديد</span>
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <form onSubmit={handelSubmit}>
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
                disabled={isLoading}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="rank"> الرتبة</Label>
              <Input
                id="rank"
                name="rank"
                value={formData.rank}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="role">الدور</Label>
              <Select
                onValueChange={(value) =>
                  SetFormData({ ...formData, role: value })
                }
                value={formData.role}
                disabled={isLoading}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر الدور" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="lab_manager"> مشرف مختبر </SelectItem>
                    <SelectItem value="admin"> مشرف المختبرات </SelectItem>
                    <SelectItem value="superAdmin"> مشرف النظام </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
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
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>

          <DialogFooter className="gap-3 mt-4">
            <div className="flex justify-between w-full items-center">
              <DialogClose asChild>
                <Button disabled={isLoading} variant="outline" type="button">
                  إلغاء
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "جاري الحفظ..." : "حفظ"}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
