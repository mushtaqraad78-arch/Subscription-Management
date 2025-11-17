# نشر التطبيق على Netlify 🚀

## الطريقة الأولى: النشر عبر موقع Netlify (الأسهل) ⭐

### 1. إنشاء حساب على Netlify
1. اذهب إلى https://netlify.com
2. سجل الدخول أو أنشئ حساب جديد باستخدام GitHub/GitLab/Bitbucket

### 2. رفع المشروع إلى GitHub (إذا لم يكن مرفوعاً)

```bash
# في مجلد المشروع
git init
git add .
git commit -m "Initial commit - Subscriber Management Dashboard"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 3. استيراد المشروع في Netlify

1. اذهب إلى https://app.netlify.com
2. اضغط **Add new site** → **Import an existing project**
3. اختر **GitHub** (أو المنصة التي تستخدمها)
4. ابحث عن المستودع واختره
5. في صفحة الإعدادات:
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build` (سيتم اكتشافه تلقائياً)
   - **Publish directory**: `dist` (سيتم اكتشافه تلقائياً)

### 4. إضافة متغيرات البيئة

1. في صفحة إعدادات الموقع، اذهب إلى **Site configuration** → **Environment variables**
2. اضغط **Add a variable**
3. أضف المتغيرات التالية:

```
Key: VITE_SUPABASE_URL
Value: https://jquzcbsbestzunaqawdy.supabase.co

Key: VITE_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpxdXpjYnNiZXN0enVuYXFhd2R5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NzE2NzEsImV4cCI6MjA3NjU0NzY3MX0.c6EMg50tFSNUGBQv7_Xmh_ln_0XQEKNuWNh8iV-amQg
```

### 5. النشر

اضغط على **Deploy site** وانتظر حتى يكتمل النشر!

سيتم إعطاؤك رابط مثل: `https://your-site-name.netlify.app`

---

## الطريقة الثانية: النشر عبر Netlify CLI

### 1. تثبيت Netlify CLI

```bash
npm install -g netlify-cli
```

### 2. تسجيل الدخول

```bash
netlify login
```

### 3. بناء المشروع

```bash
npm run build
```

### 4. النشر

```bash
# للنشر التجريبي (draft)
netlify deploy

# بعد التأكد من النتيجة، انشر للإنتاج
netlify deploy --prod
```

### 5. إضافة متغيرات البيئة عبر CLI

```bash
netlify env:set VITE_SUPABASE_URL "https://jquzcbsbestzunaqawdy.supabase.co"
netlify env:set VITE_SUPABASE_ANON_KEY "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## الطريقة الثالثة: النشر بالسحب والإفلات (Drag & Drop)

### بدون Git!

1. قم ببناء المشروع محلياً:
   ```bash
   npm run build
   ```

2. اذهب إلى https://app.netlify.com/drop

3. اسحب مجلد `dist` وأفلته في الصفحة

4. انتظر حتى يكتمل الرفع

5. أضف متغيرات البيئة من **Site configuration** → **Environment variables**

6. أعد النشر من **Deploys** → **Trigger deploy** → **Deploy site**

---

## بعد النشر ✅

### الحصول على رابط التطبيق
سيكون الرابط بصيغة:
```
https://your-site-name.netlify.app
```

### تخصيص اسم الموقع
1. اذهب إلى **Site configuration** → **General** → **Site details**
2. اضغط **Change site name**
3. أدخل الاسم الجديد (مثل: `subscriber-dashboard`)
4. الرابط الجديد: `https://subscriber-dashboard.netlify.app`

### إعداد Domain مخصص (اختياري)
1. اذهب إلى **Domain management** → **Add a domain**
2. أدخل النطاق الخاص بك
3. اتبع التعليمات لتحديث DNS

---

## تحديث التطبيق 🔄

### إذا كنت تستخدم Git:
```bash
git add .
git commit -m "Your update message"
git push
```
**Netlify سينشر تلقائياً عند كل push!** 🎉

### إذا كنت تستخدم CLI:
```bash
npm run build
netlify deploy --prod
```

### إذا كنت تستخدم السحب والإفلات:
1. ابنِ المشروع: `npm run build`
2. اذهب إلى **Deploys**
3. اسحب مجلد `dist` الجديد

---

## المميزات الإضافية في Netlify

### 1. Preview Deployments
- كل Pull Request يحصل على preview URL تلقائياً
- يمكنك اختبار التغييرات قبل الدمج

### 2. Split Testing
- اختبار A/B مدمج
- يمكنك اختبار نسختين من الموقع

### 3. Forms
- معالجة النماذج مجاناً
- بدون backend

### 4. Analytics
- تحليلات مدمجة
- لا تحتاج إلى Google Analytics

---

## استكشاف الأخطاء 🔧

### المشكلة: خطأ في البناء

**الحل:**
1. تحقق من **Deploy logs** في Netlify
2. تأكد من أن `npm run build` يعمل محلياً
3. تحقق من Node.js version في `netlify.toml`

### المشكلة: 404 عند التنقل

**الحل:**
- تأكد من وجود ملف `netlify.toml` في جذر المشروع
- تأكد من وجود ملف `public/_redirects`

### المشكلة: خطأ في الاتصال بـ Supabase

**الحل:**
1. تأكد من إضافة متغيرات البيئة في Netlify
2. تحقق من صحة URL و API Key
3. تأكد من أن اسم المتغيرات يبدأ بـ `VITE_`
4. أعد النشر بعد إضافة المتغيرات

### المشكلة: الصفحة بيضاء بعد النشر

**الحل:**
1. افتح Developer Console في المتصفح
2. تحقق من الأخطاء
3. عادة تكون المشكلة في متغيرات البيئة

---

## الأوامر المفيدة

```bash
# معاينة محلية للموقع المبني
npm run preview

# فحص الموقع على Netlify
netlify open

# عرض معلومات الموقع
netlify status

# عرض سجلات البناء
netlify watch

# ربط مشروع موجود
netlify link
```

---

## مقارنة مع Vercel

| الميزة | Netlify | Vercel |
|--------|---------|--------|
| النشر التلقائي | ✅ | ✅ |
| Preview URLs | ✅ | ✅ |
| مجاني للمشاريع الشخصية | ✅ | ✅ |
| Forms مدمجة | ✅ | ❌ |
| Edge Functions | ✅ | ✅ |
| سهولة الاستخدام | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## روابط مفيدة

- [توثيق Netlify](https://docs.netlify.com)
- [توثيق Vite على Netlify](https://docs.netlify.com/integrations/frameworks/vite/)
- [إدارة متغيرات البيئة](https://docs.netlify.com/environment-variables/overview/)
- [Netlify Community](https://answers.netlify.com/)

---

**الآن التطبيق جاهز للنشر على Netlify! 🎉**
