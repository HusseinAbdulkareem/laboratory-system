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
import { Trash2 } from "lucide-react";
import { useAxios } from "@/hooks/useAxios";
import { toast } from "sonner";

export default function DeleteUser({ users, refetch }) {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const axios = useAxios();

  const handleDelete = async () => {
    setIsLoading(true);

    try {
      const response = await axios.delete(`auth/delete/${users._id}`);

      if (response.data.success === false) {
        toast.error(response.data.message || "فشل حذف المستخدم");
        return;
      }
      toast.success("تم حذف المستخدم بنجاح");

      refetch();
      setOpen(false);
    } catch (error) {
      toast.error(error?.response?.data?.message || "حدث خطأ أثناء حذف العينة");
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
          <p className="text-base text-muted-foreground leading-relaxed">
            هل أنت متأكد من حذف هذا المستخدم ؟ هذا الإجراء لا يمكن التراجع عنه.
          </p>

          <div className="rounded-lg bg-muted p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">
                اسم المستخدم:
              </span>
              <span className="font-semibold">{users?.fullName}</span>
            </div>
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
                حذف نهائياً
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
