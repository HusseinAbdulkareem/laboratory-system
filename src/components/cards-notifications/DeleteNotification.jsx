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
export default function DeleteNotification({ data, refetch }) {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const axios = useAxios();

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axios.delete(`notifcation/${data._id}`);

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل حذف الإشعار");
        return;
      }

      toast.success("تم حذف الإشعار بنجاح");
      refetch();
      setOpen(false);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "حدث خطأ أثناء حذف الإشعار";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="">
        <button className="flex items-center   text-red-700 w-full rounded-md">
          <Trash2 className="ml-1 h-4 w-4" />
          حذف الإشعار
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px]" dir="rtl">
        <DialogHeader>
          <div className="flex items-center gap-3 justify-center text-center">
            <DialogTitle className="text-lg font-semibold">
              تأكيد حذف الإشعار
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <p className="text-base text-muted-foreground leading-relaxed">
            هل أنت متأكد من رغبتك في حذف هذا الإشعار؟
          </p>

          <div className="rounded-lg bg-muted p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">
                اسم :
              </span>
              <span className="font-semibold"> {data.lab?.labName} </span>
            </div>
          </div>

          <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <p className="text-sm text-destructive font-medium">
              سيتم حذف هذا الإشعار نهائيًا ولا يمكن التراجع عن هذا الإجراء.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-3">
          <DialogClose asChild>
            <Button variant="outline" disabled={isLoading}>
              إلغاء
            </Button>
          </DialogClose>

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
                حذف الإشعار
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
