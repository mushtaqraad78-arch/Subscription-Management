# البدء السريع - Quick Start

## ✅ تم الإعداد التالي:

### 1. تثبيت Supabase
- تم تثبيت مكتبة `@supabase/supabase-js`
- تم إنشاء ملف `.env` مع بيانات الاتصال الخاصة بك
- تم تكوين Supabase client في `lib/supabase.ts`

### 2. إعداد قاعدة البيانات
⚠️ **خطوة مهمة: يجب تنفيذ SQL في Supabase**

1. افتح لوحة تحكم Supabase: https://supabase.com/dashboard
2. اذهب إلى **SQL Editor**
3. انسخ محتوى ملف `supabase-setup.sql`
4. الصقه في المحرر واضغط **Run**

### 3. تشغيل التطبيق محلياً

```bash
# تثبيت الاعتماديات (إذا لم تكن مثبتة)
npm install

# تشغيل التطبيق
npm run dev
```

التطبيق سيعمل على: http://localhost:5173

---

## 🚀 النشر على Netlify

### الخطوات السريعة:

#### 1. تهيئة Git (إذا لم يكن مهيأ)
```bash
git init
git add .
git commit -m "Initial commit"
```

#### 2. رفع المشروع إلى GitHub
```bash
# أنشئ repository جديد على GitHub ثم:
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

#### 3. النشر على Netlify
1. اذهب إلى https://netlify.com
2. سجل الدخول أو أنشئ حساب
3. اضغط **Add new site** → **Import an existing project**
4. اختر **GitHub** واختر المستودع
5. أضف متغيرات البيئة في **Site configuration** → **Environment variables**:
   ```
   VITE_SUPABASE_URL=https://jquzcbsbestzunaqawdy.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpxdXpjYnNiZXN0enVuYXFhd2R5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NzE2NzEsImV4cCI6MjA3NjU0NzY3MX0.c6EMg50tFSNUGBQv7_Xmh_ln_0XQEKNuWNh8iV-amQg
   ```
6. اضغط **Deploy site**

### طرق بديلة:

**Netlify CLI:**
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

**السحب والإفلات (بدون Git):**
```bash
npm run build
# ثم اذهب إلى https://app.netlify.com/drop
# واسحب مجلد dist
```

---

## 📋 قائمة التحقق

- [x] تثبيت dependencies
- [x] إعداد ملف `.env`
- [ ] **تنفيذ SQL في Supabase** ⚠️
- [ ] اختبار التطبيق محلياً
- [ ] رفع الكود إلى GitHub
- [ ] النشر على Netlify

---

## 🔗 ملفات التوثيق

- **[README.md](./README.md)** - نظرة عامة على المشروع
- **[SUPABASE_SETUP_AR.md](./SUPABASE_SETUP_AR.md)** - تعليمات مفصلة لإعداد Supabase
- **[NETLIFY_DEPLOYMENT.md](./NETLIFY_DEPLOYMENT.md)** - ⚡ تعليمات مفصلة للنشر على Netlify

---

## ❓ استكشاف الأخطاء

### المشكلة: لا يمكن تحميل البيانات من Supabase
**الحل:**
1. تحقق من تنفيذ SQL في Supabase
2. تأكد من صحة URL و API Key في `.env`
3. افحص console المتصفح للأخطاء

### المشكلة: خطأ في البناء على Vercel
**الحل:**
1. تأكد من إضافة متغيرات البيئة في Vercel
2. تحقق من أن أسماء المتغيرات تبدأ بـ `VITE_`

### المشكلة: 404 عند التنقل بين الصفحات
**الحل:**
- ملف `vercel.json` موجود ويحتوي على rewrites الصحيحة

---

## 🎯 الخطوة التالية

**الآن، يجب عليك:**
1. ✅ تنفيذ SQL في Supabase Dashboard
2. ✅ اختبار التطبيق محلياً بـ `npm run dev`
3. ✅ النشر على Vercel

---

**تم الإعداد بواسطة Claude** 🤖
