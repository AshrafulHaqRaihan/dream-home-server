DREAM HOME - Integrated Multiplayer + Android Starter

এই ফোল্ডারে রয়েছে:
- server.js: Render-এ চলা Node/Socket.IO সার্ভার
- www/index.html: 3D গ্রামের প্রাথমিক ওয়েব গেম
- package.json: সার্ভার ও Capacitor dependencies
- capacitor.config.json: Android অ্যাপের সেটিংস

গুরুত্বপূর্ণ:
এটি একটি প্রাথমিক 3D multiplayer starter, সম্পূর্ণ ফিচারসমৃদ্ধ গেম নয় এবং APK ফাইলও নয়।
বর্তমান সার্ভার state JSON ফাইলে সংরক্ষণ করে; Render Free instance-এ স্থায়ী disk না থাকলে restart/redeploy-এর পর save হারাতে পারে।

GitHub আপডেট করার নিয়ম:
1. এই ZIP extract করুন।
2. আপনার আগে clone করা dream-home-server রিপোজিটরির ফোল্ডারে সব ফাইল copy করুন; পুরোনো ফাইল overwrite করুন।
3. Git Bash ওই রিপোজিটরি ফোল্ডারে খুলে চালান:
   git add .
   git commit -m "Add DREAM HOME 3D client and Android setup"
   git push

Render একই GitHub repository থেকে আবার deploy করবে। Build Command: npm install; Start Command: npm start.

Android build (Windows):
1. Node.js এবং Android Studio ইনস্টল থাকতে হবে।
2. Git Bash-এ project root-এ গিয়ে চালান:
   npm install
   npx cap add android
   npx cap sync android
   npx cap open android
3. Android Studio থেকে Build > Build Bundle(s) / APK(s) > Build APK(s).

দুই ফোনে একই server URL ও একই farm code DREAMHOME01 ব্যবহার করুন।
