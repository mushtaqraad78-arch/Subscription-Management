# إعداد قاعدة البيانات Supabase

## الخطوات المطلوبة:

### 1. إنشاء الجدول في Supabase

1. افتح لوحة تحكم Supabase: https://supabase.com/dashboard
2. اختر مشروعك أو أنشئ مشروع جديد
3. انتقل إلى **SQL Editor** من القائمة الجانبية
4. انسخ محتوى ملف `supabase-setup.sql` والصقه في محرر SQL
5. اضغط على **Run** لتنفيذ الأمر

### 2. التحقق من إنشاء الجدول

1. انتقل إلى **Table Editor** من القائمة الجانبية
2. يجب أن ترى جدول `subscribers` في القائمة
3. تحقق من وجود الأعمدة التالية:
   - id (UUID)
   - name (TEXT)
   - username (TEXT)
   - ip (TEXT)
   - startDate (TIMESTAMP)
   - endDate (TIMESTAMP)
   - amount (INTEGER)
   - paid (BOOLEAN)
   - avatar (TEXT)
   - created_at (TIMESTAMP)
   - updated_at (TIMESTAMP)

### 3. إعداد متغيرات البيئة

تأكد من وجود ملف `.env` في جذر المشروع مع المتغيرات التالية:

```
VITE_SUPABASE_URL=https://jquzcbsbestzunaqawdy.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpxdXpjYnNiZXN0enVuYXFhd2R5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NzE2NzEsImV4cCI6MjA3NjU0NzY3MX0.c6EMg50tFSNUGBQv7_Xmh_ln_0XQEKNuWNh8iV-amQg
```

### 4. تشغيل التطبيق محلياً

```bash
npm install
npm run dev
```

### 5. نشر التطبيق على Vercel

راجع ملف `VERCEL_DEPLOYMENT.md` للحصول على التعليمات الكاملة.

## ملاحظات مهمة:

- الجدول الآن يستخدم UUID بدلاً من ID رقمي
- تم تفعيل Row Level Security (RLS) للحماية
- السياسة الحالية تسمح بالوصول للجميع - يمكنك تغييرها لتقتصر على المستخدمين المصادق عليهم
- يتم تحديث حقل `updated_at` تلقائياً عند كل تعديل

## استكشاف الأخطاء:

إذا واجهت مشكلة في الاتصال بقاعدة البيانات:
1. تحقق من صحة URL و API Key في ملف `.env`
2. تحقق من تفعيل RLS والسياسات في Supabase
3. افتح console المتصفح لرؤية رسائل الأخطاء التفصيلية
