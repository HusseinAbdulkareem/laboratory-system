import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Notebook } from "lucide-react";

export default function NotesResults({ data }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="flex gap-1 p-0.5">
        <button className="flex items-center hover:bg-secondary/50  w-full rounded-md">
          <Notebook className="ml-3 h-4 w-4" />
          الملاحظات
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]" dir="rtl">
        <form>
          <DialogHeader className="p-4">
            <h3 className="text-lg font-medium text-center underline ">
              ملاحظات المختبر
            </h3>
          </DialogHeader>

          <div className="grid gap-3 border border-gray-300 p-4 rounded-xl">
            {data?.reviewNotes ? (
              <h2 className="text-md   font-medium mb-2">
                {" "}
                {data?.reviewNotes}{" "}
              </h2>
            ) : (
              <h2 className="text-center py-8 text-muted-foreground">
                لا توجد ملاحظات لهذا العميل
              </h2>
            )}
          </div>
          <DialogFooter className="  gap-3 mt-4">
            <DialogClose asChild>
              <Button variant="outline">إلغاء</Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
