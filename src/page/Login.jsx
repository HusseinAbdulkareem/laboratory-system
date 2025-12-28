import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAxios } from "@/hooks/useAxios";
import { Context } from "@/hooks/Context.jsx";
import { toast } from "sonner";

function Login() {
  const [username, setusername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const axios = useAxios();
  const navigate = useNavigate();
  const { setToken, setUserToken } = useContext(Context);

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!username.trim()) {
      toast.error("يرجى إدخال اسم المستخدم");
      return;
    }

    if (!password.trim()) {
      toast.error("يرجى إدخال كلمة المرور");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post("auth/login", {
        username,
        password,
      });

      if (response.data?.success === false) {
        toast.error(response.data?.message || "حدث خطأ أثناء تسجيل الدخول");
        setIsLoading(false);
        return;
      }

      const token = response.data?.data?.token || response.data?.token;
      const user = response.data?.data?.user || response.data?.user;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        setToken(token);
        setUserToken(user);

        toast.success("تم تسجيل الدخول بنجاح", { duration: 700 });

        setTimeout(() => {
          if (user.role === "superAdmin") {
            navigate("/");
          } else if (user.role === "admin") {
            navigate("/labs");
          } else if (user.role === "lab_manager") {
            navigate("/samplesById");
          } else {
            navigate("/");
          }
        }, 100);
      } else {
        toast.error("حدث خطأ في البيانات المستلمة");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء تسجيل الدخول"
      );
      setIsLoading(false);
    }
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-50 via-amber-100/50 to-amber-50 dark:from-amber-950/20 dark:via-amber-900/10 dark:to-amber-950/20 p-4"
      dir="rtl"
    >
      <Card className="w-full max-w-lg shadow-2xl border-amber-200/50 dark:border-amber-500/20 bg-white/95 dark:bg-card/95 backdrop-blur">
        <CardHeader className="space-y-3 pb-6 border-b border-amber-600/10 dark:border-amber-500/20">
          <div className="text-center space-y-2">
            <CardTitle className="text-2xl font-bold tracking-tight text-amber-900 dark:text-amber-100">
              نظام إدارة المختبرات
            </CardTitle>
            <div className="text-sm text-amber-700 dark:text-amber-400 font-medium space-y-1">
              <p>وزارة الدفاع</p>
              <p>مديرية الاستخبارات العسكرية</p>
              <p>وحدة الادلة الجنائية</p>
            </div>
          </div>
          <CardDescription className="text-center text-sm text-amber-600 dark:text-amber-400/80 pt-2">
            الرجاء تسجيل الدخول للوصول إلى النظام
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="username"
                className="text-sm font-medium text-amber-900 dark:text-amber-100"
              >
                اسم المستخدم
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="أدخل اسم المستخدم"
                className="text-right border-amber-600/20 dark:border-amber-500/30 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
                value={username}
                onChange={(e) => setusername(e.target.value)}
                disabled={isLoading}
                autoComplete="username"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-amber-900 dark:text-amber-100"
                >
                  كلمة المرور
                </Label>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="أدخل كلمة المرور"
                className="text-right border-amber-600/20 dark:border-amber-500/30 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                autoComplete="current-password"
              />
            </div>

            <Button
              type="submit"
              className="w-full font-medium shadow-md"
              disabled={isLoading}
            >
              {isLoading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
