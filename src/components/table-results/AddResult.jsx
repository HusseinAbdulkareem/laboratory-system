import React, { useContext, useEffect, useState } from "react";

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
import { Context } from "@/hooks/Context";
import { Textarea } from "../ui/textarea";

export default function AddResult({ refetch }) {
  const axios = useAxios();
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { lab } = useContext(Context);
  const [samples, setSamples] = useState([]);
  const [loadingSamples, setLoadingSamples] = useState(false);

  const [formData, setFormData] = useState({
    sample: "",
    resultValue: "",
    testName: "",
    reviewNotes: "",
  });

  useEffect(() => {
    const fetchSamples = async () => {
      if (lab) {
        setLoadingSamples(true);
        try {
          const response = await axios.get(`samples?lab=${lab}`);

          if (response.data.success && response.data.data.samples) {
            setSamples(response.data.data.samples);
          } else {
            setSamples([]);
          }
        } catch (error) {
          console.error("Error fetching samples:", error);
          toast.error("فشل في جلب العينات");
        } finally {
          setLoadingSamples(false);
        }
      }
    };

    fetchSamples();
  }, [lab]);

  useEffect(() => {
    if (open) {
      setFormData({
        sample: "",
        resultValue: "",
        testName: "",
        reviewNotes: "",
      });
    }
  }, [open]);

  const handelSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const response = await axios.post("results", formData);

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل إضافة نتيجة");
        setIsLoading(false);
        return;
      }
      toast.success("تم إضافة نتيجة بنجاح");

      setOpen(false);
      setFormData({ sample: "", resultValue: "", testName: "" });
      await refetch();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء إضافة نتيجة"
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
          <span>إضافة نتيجة جديدة</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <form onSubmit={handelSubmit}>
          <DialogHeader>
            <DialogTitle>اضافة نتيجة</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="sample">العينة</Label>
              <Select
                value={formData.sample}
                onValueChange={(value) =>
                  setFormData({ ...formData, sample: value })
                }
                disabled={loadingSamples}
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={
                      loadingSamples ? "جاري تحميل العينات..." : "اختر العينة"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {loadingSamples ? (
                      <SelectItem value="loading" disabled>
                        جاري التحميل...
                      </SelectItem>
                    ) : samples && samples.length > 0 ? (
                      samples.map((sample) => (
                        <SelectItem value={sample._id} key={sample._id}>
                          {sample.sampleId}
                        </SelectItem>
                      ))
                    ) : (
                      <SelectItem value="no-samples" disabled>
                        لا يوجد عينات
                      </SelectItem>
                    )}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="testName">اسم الفحص</Label>
              <Input
                id="testName"
                name="testName"
                value={formData.testName}
                onChange={(e) =>
                  setFormData({ ...formData, testName: e.target.value })
                }
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="resultValue"> النتيجة</Label>
              <Input
                id="resultValue"
                name="resultValue"
                value={formData.resultValue}
                onChange={(e) =>
                  setFormData({ ...formData, resultValue: e.target.value })
                }
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="reviewNotes"> الملاحظات </Label>
              <Textarea
                className="resize-none h-32"
                placeholder="أدخل الملاحظات (اختياري)"
                id="reviewNotes"
                name="reviewNotes"
                value={formData.reviewNotes}
                onChange={(e) =>
                  setFormData({ ...formData, reviewNotes: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter className="  gap-3 mt-4">
            <div className="flex justify-between w-full items-center">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "جاري الحفظ..." : "حفظ"}
              </Button>

              <DialogClose asChild>
                <Button type="button" disabled={isLoading} variant="outline">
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
