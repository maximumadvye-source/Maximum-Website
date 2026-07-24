# دليل المساهمة - Contributing Guide

## المقدمة

شكراً لك على اهتمامك بالمساهمة في مشروع شاشة ماكسيمم الإعلانية 3D! هذا الدليل سيساعدك على فهم عملية المساهمة.

## قبل البدء

1. اقرأ [README.md](README.md)
2. تفهم هيكل المشروع
3. اختبر المشروع محلياً

## نوع المساهمات

### 1. تقارير الأخطاء (Bug Reports)

إذا وجدت خطأ، يرجى:

```markdown
**الوصف:**
وصف مختصر للمشكلة

**كيفية إعادة إنتاج الخطأ:**
1. اذهب إلى ...
2. اضغط على ...
3. شاهد الخطأ

**السلوك المتوقع:**
ماذا يجب أن يحدث

**السلوك الفعلي:**
ماذا حدث فعلاً

**البيئة:**
- نظام التشغيل: Windows 10
- المتصفح: Chrome 120
- الإصدار: 1.0.0
```

### 2. الميزات الجديدة (Feature Requests)

```markdown
**الوصف:**
وصف الميزة الجديدة

**المشكلة التي تحل:**
ماذا ستحل هذه الميزة

**الحل المقترح:**
كيف تتخيل الحل

**بدائل أخرى:**
هل هناك حلول بديلة
```

### 3. تحسينات الكود (Code Improvements)

```markdown
**الملف:**
المسار/الملف.js

**التحسين:**
وصف التحسين

**الفائدة:**
ما فائدة التحسين

**تأثير الأداء:**
هل يحسن الأداء؟
```

## خطوات المساهمة

### المتطلبات الأساسية

```bash
# استنساخ المشروع
git clone https://github.com/yourusername/maximum-website.git
cd Maximum-Website

# تثبيت الحزم
npm install

# تشغيل الخادم
npm run dev
```

### سير العمل

1. **إنشاء فرع جديد**
```bash
git checkout -b feature/your-feature-name
```

2. **إجراء التغييرات**
   - قم بتعديل الملفات
   - اتبع معايير الكود (انظر أدناه)
   - أضف تعليقات إذا لزم الأمر

3. **الاختبار**
```bash
# اختبر التغييرات محلياً
npm run dev

# تحقق من الأداء
npm run build
```

4. **الـ Commit**
```bash
git add .
git commit -m "Add: وصف قصير للتغيير"
```

5. **الـ Push**
```bash
git push origin feature/your-feature-name
```

6. **فتح Pull Request**
   - اشرح التغييرات
   - أضف لقطات شاشة إذا لزم الأمر
   - ربط أي issues ذات صلة

## معايير الكود

### JavaScript

```javascript
// ✅ جيد - استخدم const و let
const initNavbar = () => {
  let isActive = false;
  // ...
};

// ✅ جيد - استخدم arrow functions
const handleClick = (event) => {
  // ...
};

// ✅ جيد - إضافة تعليقات واضحة
// تهيئة القائمة العلوية
export function initNavbar() {
  // ...
}

// ❌ سيء - تجنب var
var oldVariable = true;

// ❌ سيء - تجنب الوظائف الطويلة جداً
// قسم الوظائف الكبيرة إلى وحدات صغيرة
```

### CSS

```css
/* ✅ جيد - استخدم متغيرات CSS */
:root {
  --primary: #0EA5E9;
  --dark: #081120;
}

.button {
  background: var(--primary);
}

/* ✅ جيد - استخدم Flexbox و Grid */
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

/* ✅ جيد - استخدم Classes */
.nav-link {
  color: white;
}

/* ❌ سيء - تجنب الألوان المكتوبة مباشرة */
.button {
  background: #0EA5E9;
}

/* ❌ سيء - تجنب !important */
.element {
  color: red !important;
}
```

### HTML

```html
<!-- ✅ جيد - استخدم semantic HTML -->
<button class="btn btn-primary">اضغط هنا</button>
<section id="services" class="services">
  <h2>الخدمات</h2>
</section>

<!-- ✅ جيد - استخدم aria attributes -->
<button aria-label="فتح القائمة" class="hamburger">
  <span></span>
  <span></span>
</button>

<!-- ✅ جيد - استخدم data attributes -->
<div data-filter="outdoor" class="portfolio-item">
  <!-- ... -->
</div>

<!-- ❌ سيء - تجنب divs الزائدة -->
<div class="wrapper">
  <div class="container">
    <div class="content">
```

## معايير الالتزام (Commit Messages)

استخدم الصيغة التالية:

```
<type>: <subject>

<body>

<footer>
```

### أنواع الالتزامات

- **feat**: ميزة جديدة
- **fix**: إصلاح خطأ
- **docs**: تحديثات التوثيق
- **style**: تنسيق (بدون تغيير وظيفي)
- **refactor**: إعادة هيكلة الكود
- **perf**: تحسينات الأداء
- **test**: إضافة اختبارات
- **chore**: تحديثات البناء والأدوات

### الأمثلة

```
feat: إضافة معرض الصور التفاعلي

- إضافة وحدة gallery.js
- إضافة فلترة المشاريع
- إضافة تأثيرات عند التمرير

Fixes #123
```

```
fix: إصلاح الخطأ في الـ responsive navbar

- تصحيح قائمة المحمول
- إضافة hamburger menu
- اختبار على جميع الأجهزة

Fixes #456
```

## مرجعية الاختبار

قبل فتح Pull Request، تأكد من:

- [ ] الكود يعمل محلياً بدون أخطاء
- [ ] اختبرت على Chrome و Firefox
- [ ] اختبرت على الهاتف والـ Tablet
- [ ] الـ PageSpeed > 95
- [ ] لا توجد أخطاء في الـ Console
- [ ] اتبعت معايير الكود
- [ ] أضفت تعليقات إذا لزم الأمر

## مراجعة Pull Request

يمكن أن يستغرق المراجعة بعض الوقت. عندما يتم مراجعة PR:

1. سنقرأ الكود بعناية
2. قد نطلب تعديلات
3. عند الموافقة، سيتم دمج الـ PR

## الأسئلة الشائعة

### س: كيف أبدأ بمساهمتي الأولى؟
**ج**: ابدأ بإصلاح أخطاء صغيرة أو تحسين التوثيق.

### س: هل يجب أن أطلب إذناً قبل العمل على ميزة؟
**ج**: نعم، يرجى فتح Issue أولاً للنقاش.

### س: ماذا لو رفضت المساهمة؟
**ج**: لا تقلق! قد نشرح السبب وكيفية التحسين.

### س: كم مرة يتم الاختبار قبل الدمج؟
**ج**: كل مساهمة يتم اختبارها على أجهزة متعددة.

---

## 🙏 شكراً لك!

مساهمتك مهمة لنا. شكراً على جعل هذا المشروع أفضل!