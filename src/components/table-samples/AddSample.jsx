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

import { Textarea } from "../ui/textarea";
import { FetchLabsSelect } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export default function AddSample({ refetch }) {
  const { data: labsData } = useQuery(FetchLabsSelect());
  const labs = labsData?.labs || [];
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    sampleId: "",
    lab: "",
    note: "",
  });
  const axios = useAxios();

  useEffect(() => {
    if (open) {
      setFormData({ sampleId: "", lab: "", note: "" });
    }
  }, [open]);

  const handelSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.sampleId.trim()) {
      toast.error("يرجى إدخال اسم العينة");
      return;
    }

    if (!formData.lab) {
      toast.error("يرجى اختيار المختبر");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post("samples", formData);

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل إضافة العينة");
        return;
      }
      toast.success("تمت إضافة العينة بنجاح");
      refetch();
      setOpen(false);
      setFormData({ sampleId: "", lab: "", note: "" });
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء إضافة العينة"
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
          <span> اضافة عينة جديدة</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <form onSubmit={handelSubmit}>
          <DialogHeader>
            <DialogTitle>اضافة عينة</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="sampleId">اسم العينة</Label>
              <Input
                placeholder="ادخل اسم العينة"
                id="sampleId"
                name="sampleId"
                value={formData.sampleId}
                onChange={(e) =>
                  setFormData({ ...formData, sampleId: e.target.value })
                }
                disabled={isLoading}
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="lab">المختبر</Label>
              <Select
                placeholder="اختر المختبر"
                id="lab"
                name="lab"
                value={formData.lab}
                onValueChange={(value) =>
                  setFormData({ ...formData, lab: value })
                }
                disabled={isLoading}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر المختبر" />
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

            <div className="grid gap-3 mt-2">
              <Label htmlFor="note"> الملاحظات</Label>
              <Textarea
                placeholder="ادخل الملاحظات (اختياري)"
                id="note"
                className="resize-none h-32"
                name="note"
                value={formData.note}
                onChange={(e) =>
                  setFormData({ ...formData, note: e.target.value })
                }
                disabled={isLoading}
              />
            </div>
          </div>

          <DialogFooter className="gap-3 mt-4">
            <div className="flex justify-between w-full items-center">
              <Button type="submit" disabled={isLoading}>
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
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
