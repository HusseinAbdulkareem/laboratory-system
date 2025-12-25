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
import { useAxios } from "@/hooks/useAxios";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import { Textarea } from "../ui/textarea";

export default function UpdateResult({ data, refetch }) {
  const axios = useAxios();
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    resultValue: "",
    sampleId: "",
    testName: "",
    performedByName: "",
    reviewNotes: "",
  });

  useEffect(() => {
    if (open) {
      setFormData({
        resultValue: data?.resultValue || "",
        testName: data?.testName || "",
        sampleId: data?.sample?.sampleId || "",
        performedByName: data?.performedBy?.fullName || "",
        reviewNotes: data?.reviewNotes || "",
      });
    }
  }, [open, data]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.put(`results/${data._id}`, {
        resultValue: formData.resultValue,
      });

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل تحديث النتيجة");
        return;
      }

      toast.success("تم تحديث النتيجة بنجاح");
      refetch();
      setOpen(false);
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "حدث خطأ أثناء تحديث النتيجة";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center hover:bg-secondary/50 w-full rounded-md p-1">
          <Pencil className="ml-3 h-4 w-4" />
          تعديل
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <form onSubmit={handleUpdate}>
          <DialogHeader>
            <DialogTitle>تحديث النتيجة</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* samples */}

            <div className="grid grid-cols-2 gap-6">
              <div className="grid gap-3">
                <Label htmlFor="sample">العينة</Label>
                <Input
                  id="sample"
                  value={formData.sampleId}
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">
                  لا يمكن تغيير العينة بعد إنشاء النتيجة
                </p>
              </div>

              {/* testName */}
              <div className="grid gap-3">
                <Label htmlFor="testName">اسم الفحص</Label>
                <Input
                  id="testName"
                  value={formData.testName}
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">
                  لا يمكن تغيير اسم الفحص بعد إنشاء النتيجة
                </p>
              </div>
            </div>

            {/* performedByName */}
            <div className="grid gap-3">
              <Label htmlFor="fullName"> الطبيب الفاحص</Label>
              <Input
                id="fullName"
                name="fullName"
                value={formData.performedByName}
                disabled
                className="bg-muted"
              />
              <p className="text-xs text-muted-foreground">
                لا يمكن تغيير اسم الطبيب بعد إنشاء النتيجة
              </p>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="resultValue"> النتيجة</Label>
              <Textarea
                id="resultValue"
                name="resultValue"
                value={formData.resultValue || "لا توجد عينة"}
                onChange={(e) =>
                  setFormData({ ...formData, resultValue: e.target.value })
                }
                className="bg-muted"
                disabled
              />
            </div>

            {/* resultValue */}
            <div className="grid gap-3">
              <Label htmlFor="reviewNotes">الملاحظات</Label>
              <Textarea
                className="resize-none h-32"
                id="reviewNotes"
                name="reviewNotes"
                value={formData.reviewNotes || "لا توجد عينة"}
                onChange={(e) =>
                  setFormData({ ...formData, reviewNotes: e.target.value })
                }
                disabled={isLoading}
              />
            </div>
          </div>
          <DialogFooter className="gap-3 mt-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "جاري التحديث..." : "تحديث"}
            </Button>

            <DialogClose asChild>
              <Button type="button" disabled={isLoading} variant="outline">
                إلغاء
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
