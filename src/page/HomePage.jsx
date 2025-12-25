import React, { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  FetchAllResults,
  FetchLabsSelect,
  FetchAllSamplesSelect,
  FetchUsersSelect,
} from "@/api/route";
import LoadingScreen from "@/utils/LoadingScreen";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FlaskConical,
  ClipboardList,
  Users,
  Activity,
  TrendingUp,
  Calendar,
  CheckCircle2,
  BarChart3,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function HomePage() {
  const { data: labsData, isLoading: labsLoading } = useQuery(
    FetchLabsSelect()
  );
  const { data: samplesData, isLoading: samplesLoading } = useQuery(
    FetchAllSamplesSelect()
  );
  const { data: resultsData, isLoading: resultsLoading } = useQuery(
    FetchAllResults()
  );
  const { data: usersData, isLoading: usersLoading } = useQuery(
    FetchUsersSelect()
  );

  const labs = labsData?.labs || [];
  const samples = samplesData?.samples || [];
  const results = resultsData?.results || [];
  const users = usersData?.users || [];

  const cumulativeData = useMemo(() => {
    const last6Months = [];
    let cumulativeSamples = 0;
    let cumulativeResults = 0;

    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthYear = date.toLocaleDateString("ar-IQ", {
        month: "short",
        year: "numeric",
      });
      const month = date.getMonth();
      const year = date.getFullYear();

      const monthSamples = samples.filter((sample) => {
        const sampleDate = new Date(sample.createdAt);
        return (
          sampleDate.getMonth() === month && sampleDate.getFullYear() === year
        );
      }).length;

      const monthResults = results.filter((result) => {
        const resultDate = new Date(result.createdAt);
        return (
          resultDate.getMonth() === month && resultDate.getFullYear() === year
        );
      }).length;

      cumulativeSamples += monthSamples;
      cumulativeResults += monthResults;

      last6Months.push({
        month: monthYear,
        "إجمالي العينات": cumulativeSamples,
        "إجمالي النتائج": cumulativeResults,
      });
    }
    return last6Months;
  }, [samples, results]);

  if (labsLoading || samplesLoading || resultsLoading || usersLoading) {
    return <LoadingScreen />;
  }

  const today = new Date();
  const formattedDate = today.toLocaleDateString("ar", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="max-w-9xl mx-auto p-4 md:p-5 space-y-5">
        {/* Welcome Header */}
        <div className="border-2 border-amber-600/20 dark:border-amber-500/30 rounded-xl p-6 md:p-8 bg-gradient-to-br from-amber-50 to-amber-100/5 dark:from-amber-950/5 dark:to-amber-900/5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-2xl md:text-3xl font-bold text-amber-900 dark:text-amber-100">
                مرحباً بك في نظام إدارة المختبرات
              </h1>
              <p className="text-amber-700/80 dark:text-amber-300/70 text-base">
                وزارة الدفاع - مديرية الاستخبارات العسكرية - وحدة الادلة
                الجنائية
              </p>
            </div>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium">{formattedDate}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Labs Card */}
          <Card className="hover:shadow-md transition-all border-amber-600/20 dark:border-amber-500/30 bg-gradient-to-br from-amber-50/50 to-transparent dark:from-amber-950/20 dark:to-transparent">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-amber-600/10 dark:bg-amber-600/20">
                  <FlaskConical className="w-6 h-6 text-amber-700 dark:text-amber-400" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-amber-600/70 dark:text-amber-400/70 font-medium mb-1">
                    المختبرات
                  </p>
                  <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                    {labs.length}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 text-xs font-medium">
                <Activity className="w-3.5 h-3.5" />
                <span>نشط</span>
              </div>
            </CardContent>
          </Card>

          {/* Samples Card */}
          <Card className="hover:shadow-md transition-all border-amber-600/20 dark:border-amber-500/20 bg-gradient-to-br from-amber-50/30 to-transparent dark:from-amber-950/10 dark:to-transparent">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-amber-600/10 dark:bg-amber-600/20">
                  <BarChart3 className="w-6 h-6 text-amber-700 dark:text-amber-400" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-amber-600/70 dark:text-amber-400/70 font-medium mb-1">
                    العينات
                  </p>
                  <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                    {samples.length}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 text-xs font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>مسجلة</span>
              </div>
            </CardContent>
          </Card>

          {/* Results Card */}
          <Card className="hover:shadow-md transition-all border-amber-600/20 dark:border-amber-500/20 bg-gradient-to-br from-amber-50/30 to-transparent dark:from-amber-950/10 dark:to-transparent">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-amber-600/10 dark:bg-amber-600/20">
                  <ClipboardList className="w-6 h-6 text-amber-700 dark:text-amber-400" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-amber-600/70 dark:text-amber-400/70 font-medium mb-1">
                    النتائج
                  </p>
                  <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                    {results.length}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 text-xs font-medium">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>مكتملة</span>
              </div>
            </CardContent>
          </Card>

          {/* Users Card */}
          <Card className="hover:shadow-md transition-all border-amber-600/20 dark:border-amber-500/30 bg-gradient-to-br from-amber-50/50 to-transparent dark:from-amber-950/20 dark:to-transparent">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-amber-600/10 dark:bg-amber-600/20">
                  <Users className="w-6 h-6 text-amber-700 dark:text-amber-400" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-amber-600/70 dark:text-amber-400/70 font-medium mb-1">
                    المستخدمين
                  </p>
                  <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                    {users.length}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 text-xs font-medium">
                <Activity className="w-3.5 h-3.5" />
                <span>نشط</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recent Labs */}
          <Card className="border-amber-600/10 dark:border-amber-500/20">
            <CardHeader className="border-b border-amber-600/10 dark:border-amber-500/20 pb-3 bg-gradient-to-r from-amber-50/30 to-transparent dark:from-amber-950/20 dark:to-transparent">
              <CardTitle className="flex items-center gap-2.5 text-lg font-semibold">
                <div className="p-2 bg-amber-600/10 dark:bg-amber-600/20 rounded-lg">
                  <FlaskConical className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                </div>
                <span className="text-amber-900 dark:text-amber-100">
                  آخر المختبرات
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              {labs.length === 0 ? (
                <div className="text-center py-8">
                  <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-3">
                    <FlaskConical className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    لا توجد مختبرات مسجلة
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {labs.slice(0, 5).map((lab, index) => (
                    <div
                      key={index}
                      className="group flex items-center gap-3 p-3 rounded-lg border hover:border-amber-600/50 dark:hover:border-amber-500/50 hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition-all"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center bg-amber-600/10 dark:bg-amber-600/20 text-sm font-bold text-amber-700 dark:text-amber-400">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">
                          {lab.labName}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          المسؤول: {lab.manager?.fullName || "غير محدد"}
                        </p>
                      </div>
                      <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                        {lab.createdAt.split("T")[0]}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Results */}
          <Card className="border-amber-600/10 dark:border-amber-500/20">
            <CardHeader className="border-b border-amber-600/10 dark:border-amber-500/20 pb-3 bg-gradient-to-r from-amber-50/20 to-transparent dark:from-amber-950/10 dark:to-transparent">
              <CardTitle className="flex items-center gap-2.5 text-lg font-semibold">
                <div className="p-2 bg-amber-600/10 dark:bg-amber-600/20 rounded-lg">
                  <ClipboardList className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                </div>
                <span className="text-amber-900 dark:text-amber-100">
                  آخر النتائج
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              {results.length === 0 ? (
                <div className="text-center py-8">
                  <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-3">
                    <ClipboardList className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    لا توجد نتائج مسجلة
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {results.slice(0, 5).map((result, index) => (
                    <div
                      key={index}
                      className="group flex items-center gap-3 p-3 rounded-lg border hover:border-amber-600/50 dark:hover:border-amber-500/50 hover:bg-amber-50/30 dark:hover:bg-amber-950/10 transition-all"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-amber-600/10 dark:bg-amber-600/20 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">
                          {result.testName}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          العينة: {result.sample?.sampleId || "غير محدد"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">
                          {result?.performedBy?.fullName}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                          {result.createdAt.split("T")[0]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Area Chart - Cumulative Statistics */}
        <Card className="border-amber-600/10 dark:border-amber-500/20">
          <CardHeader className="border-b border-amber-600/10 dark:border-amber-500/20 pb-3 bg-gradient-to-r from-amber-50/20 to-transparent dark:from-amber-950/10 dark:to-transparent">
            <CardTitle className="flex items-center gap-2.5 text-lg font-semibold">
              <div className="p-2 bg-amber-600/10 dark:bg-amber-600/20 rounded-lg">
                <Activity className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              </div>
              <span className="text-amber-900 dark:text-amber-100">
                الإحصائيات التراكمية
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {cumulativeData.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  لا توجد بيانات لعرضها
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={cumulativeData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    opacity={0.2}
                    stroke="#d97706"
                    className="dark:stroke-amber-400/20"
                  />
                  <XAxis
                    dataKey="month"
                    style={{ fontSize: "11px" }}
                    stroke="#d97706"
                    className="dark:stroke-amber-400"
                  />
                  <YAxis
                    style={{ fontSize: "11px" }}
                    stroke="#d97706"
                    className="dark:stroke-amber-400"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "2px solid #d97706",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Area
                    type="monotone"
                    dataKey="إجمالي العينات"
                    stroke="#d97706"
                    fill="#d97706"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="إجمالي النتائج"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default HomePage;
