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

import { Notebook, NotebookIcon } from "lucide-react";

export default function NotesRusulteById({ result }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="">
        <button className=" underline ">
          <NotebookIcon className="" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]" dir="rtl">
        <form>
          <DialogHeader className="p-4">
            <h3 className="text-lg font-medium text-center underline ">
              ملاحظات المختبر
            </h3>
          </DialogHeader>

          <div className="grid gap-3 border border-gray-300 p-4 rounded-xl">
            {result?.reviewNotes ? (
              <h2 className="text-sm  font-medium mb-2">
                {result?.reviewNotes}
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
