خطوات تحويل المشروع إلى ملف APK وربطه بـ Firebase:
1. تأكد من تثبيت Node.js و Android Studio على جهازك.
2. افتح مجلد المشروع في Terminal ونفذ الأوامر التالية بالترتيب:
   npm install
   npx cap add android
   npx cap sync android
3. ضع ملف google-services.json (الذي تحمله من Firebase) داخل المسار:
   android/app/google-services.json
4. افتح المشروع في Android Studio لبناء الـ APK:
   npx cap open android
   ثم من القائمة العلوية في Android Studio اختر:
   Build > Build Bundle(s) / APK(s) > Build APK(s)
