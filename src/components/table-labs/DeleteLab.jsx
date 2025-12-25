import { useState } from "react";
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
import { Trash2, AlertTriangle } from "lucide-react";
import { useAxios } from "@/hooks/useAxios";
import { toast } from "sonner";

export default function DeleteLab({ lab, refetch }) {
  const [isLoading, setIsLoading] = useState(false);
  const axios = useAxios();
  const [open, setOpen] = useState(false);

  const handleDelete = async () => {
    setIsLoading(true);

    try {
      const response = await axios.delete(`labs/${lab._id}`);

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل حذف المختبر");
        return;
      }

      toast.success("تم حذف المختبر بنجاح");
      refetch();
      setOpen(false);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "حدث خطأ أثناء حذف المختبر";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="flex gap-1 p-0.5">
        <button className="flex items-center hover:bg-secondary/50  text-red-700 w-full rounded-md">
          <Trash2 className="ml-3 h-4 w-4" />
          حذف
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px]" dir="rtl">
        <DialogHeader>
          <div className="flex items-center gap-3 justify-center text-center">
            <DialogTitle className="text-lg font-semibold">
              تأكيد حذف المختبر
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {lab && (
            <div className="rounded-lg bg-muted p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">
                  اسم المختبر :
                </span>
                <span className="font-semibold">{lab.labName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">
                  المشرف عن المختبر :
                </span>
                <span className="font-medium">{lab.manager?.fullName}</span>
              </div>
            </div>
          )}

          <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <p className="text-md text-destructive font-bold">
              تحذير: سيتم حذف جميع البيانات المرتبطة بهذا المختبر نهائياً.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-3">
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isLoading}
            className="gap-2"
          >
            {isLoading ? (
              <>
                <span className="h-4 w-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
                جارِ الحذف...
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4" />
                حذف نهائياً
              </>
            )}
          </Button>
          <DialogClose asChild>
            <Button variant="outline" disabled={isLoading}>
              إلغاء
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
