import React, { useState, useEffect } from "react";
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
import { MoreHorizontal, Search, FlaskConical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import AddLab from "@/components/table-labs/AddLab";
import UpdateLab from "@/components/table-labs/UpdateLab";
import DeleteLab from "@/components/table-labs/DeleteLab";
import { FetchLabs, FetchUsersSelect } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/utils/LoadingScreen";
import EmptyState from "@/utils/EmptyState";
import Error from "@/utils/Error";
import NotesLab from "@/components/table-labs/NotesLab";
import SmartPagination from "@/hooks/SmartPagination";

export default function Labs() {
  const [labName, setLabName] = useState("");
  const [debouncedLabName, setDebouncedLabName] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedLabName(labName);
    }, 700);

    return () => clearTimeout(timer);
  }, [labName]);

  const configQuery = FetchLabs({
    labName: debouncedLabName,
    page: currentPage,
  });
  const configQueryUsers = FetchUsersSelect();
  const { data, isLoading, isError, refetch } = useQuery(configQuery);
  const { data: usersData, isLoading: usersLoading } =
    useQuery(configQueryUsers);

  if (isLoading || usersLoading) {
    return <LoadingScreen />;
  }

  if (isError) {
    return (
      <div>
        <Error />
      </div>
    );
  }

  const labs = data?.labs || [];
  const users = usersData?.users || [];
  const pagination = data?.pagination || { total: 0, page: 1, pages: 1 };
  return (
    <div className="min-h-screen" dir="rtl">
      <div className="max-w-9xl mx-auto p-4 space-y-6">
        {/* Search and Add Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full ">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600 dark:text-amber-400" />
            <Input
              placeholder="ابحث باسم المختبر..."
              className="pr-11 h-12 border-amber-600/20 dark:border-amber-500/30 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
              value={labName}
              onChange={(e) => setLabName(e.target.value)}
            />
          </div>

          <div className="w-full sm:w-auto">
            <AddLab refetch={refetch} users={users} />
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
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px] text-amber-900 dark:text-amber-100">
                    اسم المختبر
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[250px] text-amber-900 dark:text-amber-100">
                    مشرف المختبر
                  </TableHead>

                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[250px] text-amber-900 dark:text-amber-100">
                    منشئ المختبر
                  </TableHead>

                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[100px] text-amber-900 dark:text-amber-100">
                    تاريخ الاضافة
                  </TableHead>

                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    الإجراءات
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {labs.length === 0 ? (
                  <EmptyState />
                ) : (
                  labs.map((lab, index) => (
                    <TableRow
                      key={lab.id}
                      className="hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition-colors"
                    >
                      <TableCell className="text-center font-medium">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-600/10 dark:bg-amber-600/20 text-amber-700 dark:text-amber-400 font-bold text-sm">
                          {index + 1 + (currentPage - 1) * 10}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        {lab.labName || "غير متوفر"}
                      </TableCell>
                      <TableCell className="text-center">
                        {lab.manager?.fullName || "غير متوفر"}
                      </TableCell>

                      <TableCell className="text-center">
                        {lab.createdBy?.fullName || "غير متوفر"}
                      </TableCell>

                      <TableCell className="text-center font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                            {lab?.createdAt
                              ? new Date(lab.createdAt).toLocaleDateString(
                                  "ar-IQ"
                                )
                              : "-"}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {lab?.createdAt
                              ? new Date(lab.createdAt).toLocaleTimeString(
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

                      <TableCell className="text-center">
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
                              <NotesLab lab={lab} />
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />

                            <DropdownMenuItem asChild>
                              <UpdateLab
                                lab={lab}
                                refetch={refetch}
                                users={users}
                              />
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              asChild
                              className="text-destructive focus:text-destructive"
                            >
                              <DeleteLab lab={lab} refetch={refetch} />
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
