import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(3, "يرجى إدخال اسم المستخدم"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});
