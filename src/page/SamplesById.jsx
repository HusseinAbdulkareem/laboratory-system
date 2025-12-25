import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Search, FlaskConical } from "lucide-react";

import { FetchSamplesByLabId, FetchAllSamples } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/utils/LoadingScreen";
import Error from "@/utils/Error";
import EmptyState from "@/utils/EmptyState";
import { useContext, useEffect, useState } from "react";
import { Context } from "@/hooks/Context";
import NotesSaplesById from "@/components/table-samplesbyId/NotesSaplesById";
import SmartPagination from "@/hooks/SmartPagination";

export default function SamplesById() {
  const [sampleId, setSampleId] = useState("");
  const [debouncedSampleId, setDebouncedSampleId] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSampleId(sampleId);
    }, 700);

    return () => clearTimeout(timer);
  }, [sampleId]);
  const [currentPage, setCurrentPage] = useState(1);

  const { lab, userType } = useContext(Context);

  const labId = lab;

  const ConfigQuery =
    userType === "superAdmin" || userType === "admin"
      ? FetchAllSamples({
          page: currentPage,
        })
      : FetchSamplesByLabId(labId, {
          sampleId: debouncedSampleId,
          page: currentPage,
        });

  const { data, isLoading, isError } = useQuery(ConfigQuery);

  if (isLoading) {
    return <LoadingScreen />;
  }
  if (isError) {
    return (
      <div>
        <Error />
      </div>
    );
  }

  const samples = data?.samples || data || [];
  const pagination = data?.pagination || { total: 0, page: 1, pages: 1 };

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="max-w-9xl mx-auto p-4 space-y-6">
        {/* Search  */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full ">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600 dark:text-amber-400" />
            <Input
              value={sampleId}
              onChange={(e) => setSampleId(e.target.value)}
              placeholder="ابحث باسم العينة..."
              className="pr-11 h-12 border-amber-600/20 dark:border-amber-500/30 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
            />
          </div>
        </div>

        {/* Table  */}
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
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[250px] text-amber-900 dark:text-amber-100">
                    تاريخ الاضافة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[250px] text-amber-900 dark:text-amber-100">
                    الملاحظات
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {!samples || samples.length === 0 ? (
                  <EmptyState />
                ) : (
                  samples.map((sample, index) => (
                    <TableRow
                      key={sample._id}
                      className="hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition-colors"
                    >
                      <TableCell className="text-center font-medium">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-600/10 dark:bg-amber-600/20 text-amber-700 dark:text-amber-400 font-bold text-sm">
                          {index + 1 + (pagination.page - 1) * 10 || "غير محدد"}
                        </span>
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {sample.sampleId || "غير محدد"}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {sample.lab?.labName || "غير محدد"}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {sample.lab?.manager?.fullName || "غير محدد"}
                      </TableCell>

                      <TableCell className="text-center font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                            {sample?.createdAt
                              ? new Date(sample.createdAt).toLocaleDateString(
                                  "ar-IQ"
                                )
                              : "-"}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {sample?.createdAt
                              ? new Date(sample.createdAt).toLocaleTimeString(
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
                        <NotesSaplesById sample={sample} />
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
