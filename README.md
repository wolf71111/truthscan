# TruthScan - تطبيق التحقق من الأخبار

تطبيق ويب ذكي للتحقق من صحة الأخبار والادعاءات باستخدام الذكاء الاصطناعي.

## المميزات

- ✅ التحقق السريع من الأخبار والادعاءات
- 🔍 البحث في مصادر موثوقة متعددة
- 💬 واجهة محادثة تفاعلية
- 📊 عرض مستوى المصداقية بشكل واضح

## التقنيات المستخدمة

- **Frontend**: Next.js, React, TypeScript
- **Styling**: Tailwind CSS
- **AI**: Perplexity API

## التثبيت

1. استنسخ المشروع:
```bash
git clone https://github.com/YOUR_USERNAME/truthscan.git
cd truthscan
```

2. ثبت الاعتماديات:
```bash
npm install
```

3. أنشئ ملف `.env.local` وأضف مفاتيح API:
```bash
cp .env.example .env.local
# ثم عدّل الملف وأضف مفاتيحك
```

4. شغّل التطبيق:
```bash
npm run dev
```

5. افتح المتصفح على: [http://localhost:3000](http://localhost:3000)

## المتغيرات البيئية

| المتغير | الوصف | مطلوب |
|---------|-------|-------|
| `PERPLEXITY_API_KEY` | مفتاح Perplexity API | ✅ نعم |
| `GOOGLE_FACT_CHECK_API_KEY` | مفتاح Google Fact Check | ❌ اختياري |

## الترخيص

MIT License
