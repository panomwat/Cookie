// ============================================================
//  วิธีเพิ่มสินค้าใหม่:
//  1. copy object ด้านล่าง แล้ว paste ต่อท้าย array
//  2. เปลี่ยน id (ต้องไม่ซ้ำกัน)
//  3. ใส่ข้อมูลสินค้า
//  4. sold: false = ยังไม่ขาย, sold: true = ขายแล้ว
// ============================================================

const products = [
  {
    id: 1,
    name: "Elden Ring",
    platform: "Steam",
    description: "Open-world action RPG จาก FromSoftware x George R.R. Martin สำรวจโลกแห่ง Lands Between",
    price: 890,
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg",
    sold: false,
    badge: "HOT",
    region: "Global",
    category: "Action RPG",
  },
  {
    id: 2,
    name: "Cyberpunk 2077",
    platform: "Steam",
    description: "RPG โลกอนาคต Night City เปิดโลกกว้าง เต็มไปด้วยการตัดสินใจและเนื้อเรื่องที่แตกกิ่ง",
    price: 490,
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg",
    sold: true,
    badge: null,
    region: "Global",
    category: "RPG",
  },
  {
    id: 3,
    name: "Red Dead Redemption 2",
    platform: "Steam",
    description: "เกม Western Open-world ที่ได้รับคะแนนสูงที่สุดตลอดกาล ใช้ชีวิตเป็น Arthur Morgan",
    price: 750,
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg",
    sold: false,
    badge: "NEW",
    region: "Global",
    category: "Action",
  },
  {
    id: 4,
    name: "Hollow Knight",
    platform: "Steam",
    description: "Metroidvania สุดอาร์ต สำรวจอาณาจักรแมลงใต้ดิน Hallownest ที่เต็มไปด้วยความลึกลับ",
    price: 220,
    image: "https://cdn.akamai.steamstatic.com/steam/apps/367520/header.jpg",
    sold: false,
    badge: null,
    region: "Global",
    category: "Indie",
  },
  {
    id: 5,
    name: "GTA V Premium",
    platform: "Rockstar",
    description: "เกม Open-world ที่ขายดีที่สุดในโลก พร้อม GTA Online ครบทุก DLC",
    price: 350,
    image: "https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg",
    sold: true,
    badge: null,
    region: "Global",
    category: "Action",
  },
  {
    id: 6,
    name: "Baldur's Gate 3",
    platform: "Steam",
    description: "RPG ยอดเยี่ยมแห่งปี 2023 โลก D&D ที่เต็มไปด้วยตัวเลือกและความเป็นไปได้ไม่มีขีดจำกัด",
    price: 1190,
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1086940/header.jpg",
    sold: false,
    badge: "HOT",
    region: "Global",
    category: "RPG",
  },
];

export default products;
