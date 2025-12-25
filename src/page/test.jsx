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

import { useQuery } from "@tanstack/react-query";
import { useAxios } from "@/hooks/useAxios";
import { FetchAllSamples, FetchLabs } from "@/api/route";
import { useEffect, useState } from "react";
import LoadingScreen from "@/utils/LoadingScreen";
import Error from "@/utils/Error";
import EmptyState from "@/utils/EmptyState";
// import AddSample from "@/components/table-samples/AddSample";

export default function SamplesById() {
  const [samp, SetSamp] = useState();
  const ConfigQueryLab = FetchLabs();
  const ConfigQuery = FetchAllSamples();
  const {
    data: allSamples,
    isLoading,
    isError,
    // refetch,
  } = useQuery(ConfigQuery);
  const axios = useAxios();
  // const { data: labsData } = useQuery(ConfigQueryLab);

  useEffect(() => {
    const FecthAllSample = async () => {
      try {
        let firstId;

        if (Array.isArray(allSamples) && allSamples.length > 0) {
          firstId = allSamples[0]._id;
        } else if (allSamples?.samples && Array.isArray(allSamples.samples)) {
          firstId = allSamples.samples[0]._id;
        }

        if (firstId) {
          const response = await axios.get(`samples/${firstId}`);
          const sampleData = response?.data?.data?.sample;

          if (Array.isArray(sampleData)) {
            SetSamp(sampleData);
          } else if (sampleData?.samples && Array.isArray(sampleData.samples)) {
            SetSamp(sampleData.samples);
          } else {
            SetSamp([sampleData]);
          }
        }
      } catch (error) {
        console.log("Error:", error);
      }
    };

    if (allSamples) {
      FecthAllSample();
    }
  }, [allSamples]);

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

  return (
    <div className="w-full space-y-6 p-6">
      {/*  البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="ابحث باسم العينة..." className="pr-10 h-11" />
        </div>
        {/* 
        <div className="">
          <AddSample labs={labsData?.labs || []} refetch={refetch} />
        </div> */}
      </div>

      {/* الجدول */}
      <div className="rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  رمز العينة
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  المختبر
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[250px]">
                  تاريخ الاضافة
                </TableHead>
                {/* 
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  الإجراءات
                </TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {!samp || samp.length === 0 ? (
                <EmptyState />
              ) : (
                samp?.map((sample) => (
                  <TableRow key={sample._id}>
                    <TableCell className="text-center font-mono font-semibold text-primary">
                      {sample.sampleId || "غير محدد"}
                    </TableCell>
                    <TableCell className="text-center">
                      <p className="font-medium text-base">
                        {sample.lab?.labName || "غير محدد"}
                      </p>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-medium text-base">
                        {sample.createdAt.split("T")[0]}
                      </span>
                    </TableCell>
                    {/* 
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9"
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
                          <DropdownMenuItem>
                            <Pencil className="ml-2 h-4 w-4" />
                            تعديل
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive focus:text-destructive">
                            <Trash2 className="ml-2 h-4 w-4" />
                            حذف
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell> */}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
