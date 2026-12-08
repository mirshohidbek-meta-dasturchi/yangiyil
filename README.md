# YANGIYIL

## Token va chat ID
- Token: Telegramda @BotFather → /newbot → tokenni nusxalang.
- Chat ID: botingizga /start yozing, so‘ng brauzerda `https://api.telegram.org/bot<TOKEN>/getUpdates` oching va `chat.id` ni oling.
- Token va ID faqat Vercel Environment Variables’ga yoziladi. Kodga yoki GitHub’ga yozmang.

## Joylashtirish
1. ZIP faylni oching.
2. github.com → New repository.
3. “uploading an existing file” orqali `yangiyil` papkasi ICHIDAGI barcha fayllarni yuklang (yoki `git init`, `git add .`, `git commit -m start`, `git branch -M main`, `git remote add origin URL`, `git push -u origin main`).
4. vercel.com ga GitHub orqali kiring.
5. Add New → Project → repository → Import. Framework: Other.
6. Environment Variables bo‘limini oching.
7. `TELEGRAM_BOT_TOKEN` ni kiriting.
8. `TELEGRAM_CHAT_ID` ni kiriting.
9. Deploy. (O‘zgaruvchi keyin o‘zgarsa, Redeploy qiling.)
10. Saytni telefon va kompyuterda tekshiring.
11. Test buyurtma bering va botda xabarni tekshiring.

## Narx va ma’lumotlarni o‘zgartirish
`catalog.js`: `price` (eng kichik o‘lcham narxi), `stock`, `name`, `desc`, `cat`, `isNew`, `sizes` (narx koeffitsienti), `contacts`.
Hozirgi narxlar, o‘lchamlar, kategoriyalar va mavjudlik NAMUNA — ishga tushirishdan oldin to‘g‘rilang.

## Cheklovlar
- Ro‘yxatdan o‘tish/kirish yo‘q (ma’lumotlar bazasi kerak).
- Takroriy buyurtmadan himoya server xotirasida; to‘liq kafolat uchun baza kerak.
