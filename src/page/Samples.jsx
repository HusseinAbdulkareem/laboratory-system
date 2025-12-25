import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoreHorizontal, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { FetchAllSamples } from "../api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/utils/LoadingScreen";
import AddSample from "@/components/table-samples/AddSample";
import Error from "@/utils/Error";
import EmptyState from "@/utils/EmptyState";
import Deletesample from "@/components/table-samples/DeleteSample";
import Updatesample from "@/components/table-samples/UpdateSample";
import { useEffect, useState } from "react";
import NotesSamples from "@/components/table-samples/NotesSamples";
import SmartPagination from "@/hooks/SmartPagination";

export default function Samples() {
  const [sampleId, setSampleId] = useState("");
  const [debouncedSampleId, setDebouncedSampleId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSampleId(sampleId);
    }, 700);

    return () => clearTimeout(timer);
  }, [sampleId]);

  const ConfigQuerySamples = FetchAllSamples({
    sampleId: debouncedSampleId,
    page: currentPage,
  });

  const { data, isLoading, isError, refetch } = useQuery(ConfigQuerySamples);

  if (isLoading) {
    return (
      <div>
        <LoadingScreen />
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <Error />
      </div>
    );
  }

  const sample = data?.samples || [];
  const pagination = data?.pagination || { total: 0, page: 1, pages: 1 };

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="max-w-9xl mx-auto p-4 space-y-6">
        {/* Search & Add Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative flex items-center gap-5 w-full ">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600 dark:text-amber-400" />
            <Input
              placeholder="ابحث بشفرة العينة..."
              className="pr-11 h-12 border-amber-600/20 dark:border-amber-500/30 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
              value={sampleId}
              onChange={(e) => setSampleId(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-auto">
            <AddSample refetch={refetch} />
          </div>
        </div>

        {/* Table Section */}
        <div className="rounded-xl border-2 border-amber-600/10 dark:border-amber-500/20 shadow-lg overflow-hidden bg-card">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-amber-50/50 to-transparent dark:from-amber-950/20 dark:to-transparent border-b-2 border-amber-600/10 dark:border-amber-500/20 hover:bg-gradient-to-r hover:from-amber-50/50 hover:to-transparent dark:hover:from-amber-950/20">
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    #
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    العينة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px] text-amber-900 dark:text-amber-100">
                    المختبر
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px] text-amber-900 dark:text-amber-100">
                    مشرف المختبر
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px] text-amber-900 dark:text-amber-100">
                    مرسل العينة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[250px] text-amber-900 dark:text-amber-100">
                    تاريخ الاضافة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    الإجراءات
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sample?.length === 0 ? (
                  <EmptyState />
                ) : (
                  sample?.map((s, i) => (
                    <TableRow
                      key={s.id}
                      className="hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition-colors"
                    >
                      <TableCell className="text-center font-medium">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-600/10 dark:bg-amber-600/20 text-amber-700 dark:text-amber-400 font-bold text-sm">
                          {i + 1 + (pagination.page - 1) * 10}
                        </span>
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {s.sampleId}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {s?.lab?.labName || "غير متوفر"}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {s?.lab?.manager?.fullName || "غير متوفر"}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {s?.createdBy?.fullName || "غير متوفر"}
                      </TableCell>

                      <TableCell className="text-center font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                            {s?.createdAt
                              ? new Date(s.createdAt).toLocaleDateString(
                                  "ar-IQ"
                                )
                              : "-"}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {s?.createdAt
                              ? new Date(s.createdAt).toLocaleTimeString(
                                  "ar-IQ",
                                  {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  }
                                )
                              : ""}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="text-center font-medium">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-9 w-9 hover:bg-amber-100 dark:hover:bg-amber-900/30"
                            >
                              <MoreHorizontal className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="w-48 ml-6 mt-1"
                          >
                            <DropdownMenuLabel>الإجراءات</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <NotesSamples data={s} refetch={refetch} />
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <Updatesample data={s} refetch={refetch} />
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              asChild
                              className="text-destructive focus:text-destructive"
                            >
                              <Deletesample data={s} refetch={refetch} />
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Pagination  */}
        <div className="flex justify-center">
          <SmartPagination
            totalPages={pagination.pages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
}
