import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

import AddResult from "@/components/table-results/AddResult";
import EmptyState from "@/utils/EmptyState";
import { FetchResultsByLabId, FetchAllResults } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/utils/LoadingScreen";
import Error from "@/utils/Error";
import { useContext, useState } from "react";
import { Context } from "@/hooks/Context";
import SmartPagination from "@/hooks/SmartPagination";
import NotesRusulteById from "@/components/table-resultsbyId/NotesRusulteById";

export default function ResultsById() {
  const { userType, lab, id } = useContext(Context);
  const labId = lab;

  const [currentPage, setCurrentPage] = useState(1);
  const [searchSampleId, setSearchSampleId] = useState("");

  const ConfigQueryResultsById =
    userType === "superAdmin" || userType === "admin"
      ? FetchAllResults({ page: currentPage })
      : FetchResultsByLabId(labId, id, {
          page: currentPage,
        });

  const { data, isLoading, isError, refetch } = useQuery(
    ConfigQueryResultsById
  );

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

  const allResults = Array.isArray(data)
    ? data
    : Array.isArray(data?.samples)
    ? data.samples
    : Array.isArray(data?.results)
    ? data.results
    : [];

  // فلترة النتائج بناءً على البحث
  const results = allResults.filter((result) => {
    if (!searchSampleId) return true;
    const sampleId = result?.sample?.sampleId || "";
    return sampleId.toLowerCase().includes(searchSampleId.toLowerCase());
  });

  const pagination = data?.pagination || { total: 0, page: 1, pages: 1 };

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="max-w-9xl mx-auto p-4 md:p-6 space-y-6">
        {/* Search Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full ">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600 dark:text-amber-400" />
            <Input
              placeholder="ابحث برمز العينة..."
              className="pr-11 h-12 border-amber-600/20 dark:border-amber-500/30 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
              value={searchSampleId}
              onChange={(e) => setSearchSampleId(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-auto">
            <AddResult refetch={refetch} />
          </div>
        </div>

        {/* Table Section */}
        <div className="rounded-xl border-2 border-amber-600/10 dark:border-amber-500/20 shadow-lg overflow-hidden bg-card">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-amber-50/50 to-transparent dark:from-amber-950/20 dark:to-transparent border-b-2 border-amber-600/10 dark:border-amber-500/20 hover:bg-gradient-to-r hover:from-amber-50/50 hover:to-transparent dark:hover:from-amber-950/20">
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[80px] text-amber-900 dark:text-amber-100">
                    #
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    العينة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[150px] text-amber-900 dark:text-amber-100">
                    اسم الفحص
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[200px] text-amber-900 dark:text-amber-100">
                    النتيجة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[150px] text-amber-900 dark:text-amber-100">
                    المختبر
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[150px] text-amber-900 dark:text-amber-100">
                    الطبيب الفاحص
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    تاريخ الاضافة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    الملاحظات
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {!results || results.length === 0 ? (
                  <EmptyState />
                ) : (
                  results?.map((result, index) => {
                    return (
                      <TableRow
                        key={result._id}
                        className="hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition-colors"
                      >
                        <TableCell className="text-center font-medium">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-600/10 dark:bg-amber-600/20 text-amber-700 dark:text-amber-400 font-bold text-sm">
                            {index + 1 + (pagination.page - 1) * 10}
                          </span>
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          <span className="text-amber-700 dark:text-amber-400 font-semibold">
                            {result?.sample?.sampleId || " لا توجد عينة"}
                          </span>
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          <span className="text-gray-900 dark:text-gray-100">
                            {result?.testName || "لا يوجد اسم فحص"}
                          </span>
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          <div className="max-w-[200px] mx-auto">
                            <span className="text-gray-800 dark:text-gray-200 line-clamp-2">
                              {result?.resultValue || "لا توجد نتيجة"}
                            </span>
                          </div>
                        </TableCell>

                        <TableCell className="text-center font-medium">
                          <span className="text-gray-700 dark:text-gray-300">
                            {result?.sample?.lab?.labName || "لا يوجد مختبر"}
                          </span>
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-gray-900 dark:text-gray-100 font-semibold">
                              {result?.performedBy?.fullName || " غير معروف"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                              {result?.createdAt
                                ? new Date(result.createdAt).toLocaleDateString(
                                    "ar-IQ"
                                  )
                                : "-"}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {result?.createdAt
                                ? new Date(result.createdAt).toLocaleTimeString(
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
                        <TableCell className="text-center font-medium" asChild>
                          <NotesRusulteById result={result} />
                        </TableCell>
                      </TableRow>
                    );
                  })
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
