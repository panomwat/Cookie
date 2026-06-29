# 🎮 GameKey Shop

เว็ปขายรหัสเกม สีส้ม-ดำ สไตล์ gaming ทันสมัย

## วิธีใช้งาน

### 1. เปลี่ยน Facebook Link
เปิดไฟล์ `index.html` ค้นหา `YOUR_PAGE_NAME` แล้วเปลี่ยนเป็นชื่อเพจ Facebook ของคุณ

ตัวอย่าง:
```
https://m.me/YOUR_PAGE_NAME
→ https://m.me/mygameshop
```

มีทั้งหมด **3 จุด** ที่ต้องเปลี่ยน (header, card button, CTA banner)

---

### 2. เพิ่ม / แก้ไข สินค้า
เปิดไฟล์ `src/data/products.js`

**Template สำหรับเพิ่มสินค้าใหม่:**
```js
{
  id: 7,                          // เลขไม่ซ้ำกัน
  name: "ชื่อเกม",               
  platform: "Steam",              // Steam / Epic / Rockstar / etc.
  description: "รายละเอียดเกม",  
  price: 590,                     // ราคา (บาท)
  image: "URL รูปภาพ",           // ใช้ CDN Steam หรือ URL อื่น
  sold: false,                    // false = ยังไม่ขาย, true = ขายแล้ว
  badge: "HOT",                   // "HOT" / "NEW" / null
  region: "Global",               // Global / TH / Asia / etc.
  category: "Action RPG",         // ใช้สำหรับ filter
}
```

**URL รูปจาก Steam:**
```
https://cdn.akamai.steamstatic.com/steam/apps/APP_ID/header.jpg
```
หา APP_ID ได้จาก URL ของเกมบน Steam

---

### 3. Deploy ขึ้น Vercel

**วิธีที่ 1 — ผ่าน GitHub (แนะนำ)**
1. สร้าง repo ใหม่ใน GitHub อัพโหลดไฟล์ทั้งหมด
2. ไปที่ [vercel.com](https://vercel.com) → Import Git Repository
3. เลือก repo → Deploy
4. ได้ URL ทันที! ทุกครั้งที่ push ใหม่ จะ deploy อัตโนมัติ

**วิธีที่ 2 — Vercel CLI**
```bash
npm i -g vercel
cd game-keys-shop
vercel --prod
```

---

### โครงสร้างไฟล์
```
game-keys-shop/
├── index.html          ← หน้าเว็ป หลัก (CSS + JS อยู่ในนี้)
├── src/
│   └── data/
│       └── products.js ← ข้อมูลสินค้า เพิ่ม/แก้ไขที่นี่
├── vercel.json         ← config Vercel
└── README.md
```
