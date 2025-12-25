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
import { Pencil } from "lucide-react";
import { useState, useEffect } from "react";
import { useAxios } from "@/hooks/useAxios";
import { toast } from "sonner";
import { Textarea } from "../ui/textarea";

export default function UpdateLab({ lab, refetch, users }) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const axios = useAxios();

  const [formData, setFormData] = useState({
    labName: "",
    manager: "",
    description: "",
  });

  useEffect(() => {
    if (open) {
      setFormData({
        labName: lab?.labName || "",
        manager: lab?.manager?._id || "",
        description: lab?.description || "",
      });
    }
  }, [open, lab]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.put(`/labs/${lab._id}`, {
        labName: formData.labName,
        manager: formData.manager,
        description: formData.description,
      });

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل تحديث المختبر");
        return;
      }

      toast.success("تم تحديث المختبر بنجاح");
      refetch();
      setOpen(false);
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "حدث خطأ أثناء تحديث المختبر";
      toast.error(errorMessage);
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
      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>تحديث المختبر</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-3">
              <Label htmlFor="labName">اسم المختبر</Label>
              <Input
                id="labName"
                placeholder={
                  formData?.labName ? formData?.labName : "لا يوجد اسم مختبر"
                }
                name="labName"
                value={formData.labName}
                onChange={(e) =>
                  setFormData({ ...formData, labName: e.target.value })
                }
                disabled={isLoading}
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="manager">مشرف المختبر</Label>
              <Select
                value={formData.manager}
                onValueChange={(value) =>
                  setFormData({ ...formData, manager: value })
                }
                disabled={isLoading}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر المشرف" />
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
                placeholder={
                  formData?.data ? formData?.data : "لا توجد ملاحظات"
                }
                id="description"
                className="resize-none h-32"
                name="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                disabled={isLoading}
              />
            </div>
          </div>
          <DialogFooter className="gap-3 mt-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "جاري الحفظ..." : "حفظ"}
            </Button>
            <DialogClose asChild>
              <Button variant="outline" disabled={isLoading}>
                إلغاء
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
