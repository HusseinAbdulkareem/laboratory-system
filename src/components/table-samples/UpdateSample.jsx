import React, { useState, useEffect } from "react";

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
import { FetchLabsSelect } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import { Textarea } from "../ui/textarea";

export default function Updatesample({ refetch, data }) {
  const { data: labsData } = useQuery(FetchLabsSelect());
  const labs = labsData?.labs || [];
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    sampleId: data?.sampleId || "",
    lab: data?.lab?._id || "",
    note: data?.note || "",
  });
  const axios = useAxios();

  useEffect(() => {
    if (open && data) {
      setFormData({
        sampleId: data.sampleId || "",
        lab: data.lab?._id || "",
        note: data.note || "",
      });
    }
  }, [open, data]);

  const handelUpdate = async () => {
    setIsLoading(true);
    try {
      const response = await axios.put(`samples/${data._id}`, formData);
      if (response.data.success === false) {
        toast.error(response.data.message || "فشل تحديث العينة");
        return;
      }
      toast.success("تم تحديث العينة بنجاح");

      setOpen(false);
      refetch();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء تحديث العينة"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="flex gap-1 p-0.5">
        <button className="flex items-center hover:bg-secondary/50  w-full rounded-md">
          <Pencil className="ml-3 h-4 w-4" />
          تعديل
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <DialogHeader>
          <DialogTitle>تعديل العينة</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-3">
            <Label htmlFor="sampleId">اسم العينة</Label>
            <Input
              placeholder={formData.sampleId ? formData.sampleId : "اسم العينة"}
              id="sampleId"
              name="sampleId"
              value={formData.sampleId}
              onChange={(e) =>
                setFormData({ ...formData, sampleId: e.target.value })
              }
              disabled
              className="bg-muted"
            />

            <p className="text-xs text-muted-foreground">
              لا يمكن تغيير اسم العينة بعد إنشائها
            </p>
          </div>

          <div className="grid gap-3">
            <Label htmlFor="lab">المختبر</Label>
            <Select
              value={formData.lab}
              onValueChange={(value) =>
                setFormData({ ...formData, lab: value })
              }
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue
                  placeholder={formData.lab ? formData.lab : "اختر المختبر"}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {labs && labs.length > 0 ? (
                    labs.map((lab) => (
                      <SelectItem key={lab._id} value={lab._id}>
                        {lab.labName}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="no-labs" disabled>
                      لا يوجد مختبرات
                    </SelectItem>
                  )}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-3">
            <Label htmlFor="note">ملاحظات</Label>
            <Textarea
              placeholder={formData.note ? formData.note : "ملاحظات"}
              id="note"
              name="note"
              className="resize-none h-32"
              value={formData.note}
              onChange={(e) =>
                setFormData({ ...formData, note: e.target.value })
              }
              disabled={isLoading}
            />
          </div>
        </div>
        <DialogFooter className="gap-3 mt-4">
          <Button type="submit" onClick={handelUpdate} disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="h-4 w-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
                جارِ الحفظ...
              </>
            ) : (
              <>حفظ</>
            )}
          </Button>

          <DialogClose asChild>
            <Button isLoading={isLoading} variant="outline">
              إلغاء
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
