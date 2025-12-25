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
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Textarea } from "../ui/textarea";

export default function AddLab({ refetch, users }) {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const axios = useAxios();

  const [formData, setFormData] = useState({
    manager: "",
    labName: "",
    description: "",
  });

  useEffect(() => {
    if (!open) {
      setFormData({ manager: "", labName: "", description: "" });
    }
  }, [open]);

  const handelSubmit = async (e) => {
    e.preventDefault();

    if (formData.labName === "") {
      toast.error("اسم المختبر مطلوب");
      return;
    }
    if (formData.manager === "") {
      toast.error("مشرف المختبر مطلوب");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("labs", formData);

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل إضافة المختبر");
        return;
      }

      toast.success("تم إضافة المختبر بنجاح");
      refetch();
      setOpen(false);
      setFormData({ manager: "", labName: "", description: "" });
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء إضافة المختبر"
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full gap-2 border-amber-600/30 hover:bg-amber-600 hover:text-white hover:border-amber-600 dark:hover:bg-amber-700 transition-all"
        >
          <span> اضافة المختبر جديد</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <form onSubmit={handelSubmit}>
          <DialogHeader>
            <DialogTitle>إضافة مختبر جديد</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-3">
              <Label htmlFor="labName">اسم المختبر</Label>
              <Input
                id="labName"
                name="labName"
                value={formData.labName}
                onChange={(e) =>
                  setFormData({ ...formData, labName: e.target.value })
                }
                disabled={loading}
                placeholder="أدخل اسم المختبر"
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="manager">مشرف المختبر</Label>
              <Select
                value={formData.manager}
                onValueChange={(value) =>
                  setFormData({ ...formData, manager: value })
                }
                disabled={loading}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر المسؤول" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {users && users.length > 0 ? (
                      users.map((user) => (
                        <SelectItem key={user._id} value={user._id}>
                          {user.fullName}
                        </SelectItem>
                      ))
                    ) : (
                      <SelectItem value="no-users" disabled>
                        لا يوجد مستخدمين
                      </SelectItem>
                    )}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="description">الملاحظات</Label>
              <Textarea
                id="description"
                name="description"
                className="resize-none h-32"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                disabled={loading}
                placeholder="أدخل الملاحظات (اختياري)"
              />
            </div>
          </div>

          <DialogFooter className="gap-3 mt-4 ">
            <div className="flex justify-between w-full items-center">
              <Button type="submit" disabled={loading}>
                {loading ? "جاري الحفظ..." : "حفظ"}
              </Button>

              <DialogClose asChild>
                <Button type="button" variant="outline" disabled={loading}>
                  إلغاء
                </Button>
              </DialogClose>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
