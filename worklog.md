---
Task ID: main
Agent: Z.ai Code (main)
Task: ساخت وب اپلیکیشن پیش‌بینی آب و هوا به زبان فارسی، ریسپانسیو و زیبا

Work Log:
- بررسی ساختار پروژه Next.js موجود و کامپوننت‌های shadcn/ui
- تنظیم layout.tsx با فونت Vazirmatn، direction=rtl و lang=fa
- به‌روزرسانی globals.css با متغیرهای رنگی جدید، اسکرول‌بار سفارشی، glassmorphism و انیمیشن‌های آب و هوا
- ساخت lib/weather.ts شامل: نگاشت کدهای WMO به فارسی، تبدیل اعداد فارسی، تاریخ جلالی، جهت باد، شاخص UV
- ساخت API route برای جستجوی شهر (Open-Meteo geocoding) با خروجی فارسی
- ساخت API route برای پیش‌بینی هوا (Open-Meteo forecast) شامل current/hourly/daily
- ساخت کامپوننت WeatherIcon با SVG متحرک برای ۱۰ حالت آب و هوا (آفتاب، ماه، ابر، باران، برف، رعدوبرق و...)
- ساخت کامپوننت WeatherBackground با افکت‌های متحرک (باران، برف، ابر، ستاره، رعدوبرق)
- ساخت CitySearch با autocomplete، debounce و پشتیبانی کیبورد
- ساخت CurrentWeather (hero)، WeatherDetails، HourlyForecast، DailyForecast
- ساخت page.tsx اصلی با پس‌زمینه گرادیان پویا، chips شهرهای پرطرفدار، loading/error states
- اجرای lint بدون خطا
- تست APIها با curl (جستجو و پیش‌بینی هر دو کار می‌کنند)
- بررسی با Agent Browser: صفحه رندر می‌شود، جستجوی شهر کار می‌کند، تغییر شهر به شیراز انجام شد
- تست ریسپانسیو در iPhone 14 و دسکتاپ 1440px
- بررسی بصری با VLM: دسکتاپ و موبایل هر دو زیبا، ریسپانسیو، فوتر به پایین چسبیده، بدون خطا

Stage Summary:
- اپلیکیشن کامل و کارا است. داده‌ها از Open-Meteo (رایگان، بدون نیاز به API key) دریافت می‌شود.
- کاملاً فارسی و RTL با فونت Vazirmatn
- ریسپانسیو در موبایل و دسکتاپ
- پس‌زمینه پویا و انیمیشن‌های آب و هوا بر اساس وضعیت فعلی
- پیش‌بینی ساعتی (۲۴ ساعت) و هفتگی (۷ روز)
- جزئیات کامل: رطوبت، باد، فشار، UV، طلوع/غروب و...
- بدون خطا در کنسول و lint
- فایل‌های ساخته‌شده:
  - src/app/layout.tsx, src/app/globals.css, src/app/page.tsx
  - src/app/api/weather/search/route.ts, src/app/api/weather/forecast/route.ts
  - src/lib/weather.ts
  - src/components/weather-icon.tsx, weather-background.tsx, city-search.tsx,
    current-weather.tsx, weather-details.tsx, hourly-forecast.tsx, daily-forecast.tsx
