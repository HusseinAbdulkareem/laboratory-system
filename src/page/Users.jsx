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
import { FetchUsers } from "../api/route";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import DeleteUser from "@/components/table-users/DeleteUser";
import AddUser from "@/components/table-users/AddUser";
import LoadingScreen from "@/utils/LoadingScreen";
import UpdateUser from "@/components/table-users/UpdateUser";

import Error from "@/utils/Error";
import EmptyState from "@/utils/EmptyState";
import SmartPagination from "@/hooks/SmartPagination";
export default function Users() {
  const [username, setUsername] = useState("");
  const [debouncedUsername, setDebouncedUsername] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedUsername(username);
    }, 700);
    return () => clearTimeout(timer);
  }, [username]);

  const configQuery = FetchUsers({
    username: debouncedUsername,
    page: currentPage,
  });
  const { data, isLoading, isError, refetch } = useQuery(configQuery);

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

  const pagination = {
    total: data?.total || 0,
    page: data?.page || 1,
    pages: data?.totalPages || 1,
  };
  const users = data?.users || [];

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="max-w-9xl mx-auto p-4  space-y-6">
        {/* Search & Add Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full ">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-600 dark:text-amber-400" />
            <Input
              placeholder="ابحث باسم المستخدم..."
              className="pr-11 h-12 border-amber-600/20 dark:border-amber-500/30 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-auto">
            <AddUser refetch={refetch} />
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
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[150px] text-amber-900 dark:text-amber-100">
                    اسم المستخدم
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px] text-amber-900 dark:text-amber-100">
                    الاسم الكامل
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px] text-amber-900 dark:text-amber-100">
                    الرتبة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    الدور
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[150px] text-amber-900 dark:text-amber-100">
                    التحصيل الدارسي
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[130px] text-amber-900 dark:text-amber-100">
                    رقم الرخصة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[130px] text-amber-900 dark:text-amber-100">
                    تاريخ الاضافة
                  </TableHead>
                  <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px] text-amber-900 dark:text-amber-100">
                    الإجراءات
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {!users || users.length === 0 ? (
                  <EmptyState />
                ) : (
                  users?.map((user, index) => (
                    <TableRow
                      key={user._id}
                      className="hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition-colors"
                    >
                      <TableCell className="text-center font-medium">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-600/10 dark:bg-amber-600/20 text-amber-700 dark:text-amber-400 font-bold text-sm">
                          {index + 1 + (pagination.page - 1) * 10}
                        </span>
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {user.username}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {user.fullName || "غير محدد"}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {user.rank || "غير محدد"}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {user?.role}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {user.specialization || "غير محدد"}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {user.licenseNumber || "غير محدد"}
                      </TableCell>

                      <TableCell className="text-center font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                            {user?.createdAt
                              ? new Date(user.createdAt).toLocaleDateString(
                                  "ar-IQ",
                                )
                              : "-"}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {user?.createdAt
                              ? new Date(user.createdAt).toLocaleTimeString(
                                  "ar-IQ",
                                  {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  },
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
                            <DropdownMenuLabel className="ml-1">
                              الإجراءات
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <UpdateUser refetch={refetch} users={user} />
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              asChild
                              className="text-destructive focus:text-destructive"
                            >
                              <DeleteUser refetch={refetch} users={user} />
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

        {/* Pagination Section */}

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
