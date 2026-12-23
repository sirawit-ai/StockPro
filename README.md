# StockPro — Full-Stack Inventory Management System

ระบบจัดการสต็อกสินค้าแบบครบวงจร (Full-Stack Web Application) สำหรับจัดการรายการสินค้า บันทึกประวัติการนำเข้า-เบิกออก (IN/OUT) และสรุปยอดรายวัน โดยแยกโครงสร้างการทำงานระหว่าง `Frontend`, `server` และ `database` อย่างชัดเจน

---

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript (Vanilla JS, Fetch API)
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **DevOps / Tools:** Docker (`docker-compose.yml`), Environment Variables (`.env`)

---

## Features

- **Inventory Management (`pages/Inventory`):** จัดการข้อมูลสินค้าและตรวจสอบยอดคงคลัง
- **Stock Movement History (`pages/History`):** แสดงประวัติการทำรายการนำเข้า (`IN`) และเบิกออก (`OUT`) พร้อมวัน-เวลา (รองรับรูปแบบ `th-TH`) และจำนวนสินค้า
- **Daily Summary (`pages/DailySummary`):** หน้าสรุปข้อมูลความเคลื่อนไหวของสต็อกแบบรายวัน
- **RESTful API Integration (`js/api.js`):** แยกเลเยอร์การเรียก API ออกจากส่วนแสดงผลอย่างเป็นสัดส่วน พร้อมจัดการ error กรณีโหลดข้อมูลไม่สำเร็จ

---

## Project Structure

```text
StockPro/
├── Frontend/
│   ├── assets/css/
│   │   └── style.css
│   ├── js/
│   │   └── api.js              # ตัวกลางสำหรับเรียกใช้ Backend API
│   ├── pages/
│   │   ├── DailySummary/       # หน้าสรุปยอดรายวัน
│   │   ├── History/            # หน้าประวัติการนำเข้า-เบิกออก (IN/OUT)
│   │   └── Inventory/          # หน้าจัดการสต็อกสินค้า
│   ├── index.html
│   └── script.js
├── database/
│   ├── Daily_summaries.sql     # ตารางสรุปยอดรายวัน
│   ├── Inventory_logs.sql      # ตารางประวัติการเคลื่อนไหวสต็อก
│   └── Products.sql            # ตารางข้อมูลสินค้า
└── server/
    ├── src/                    # ซอร์สโค้ดหลักของฝั่ง Backend
    ├── .env.example            # ตัวอย่างการตั้งค่า Environment Variables
    ├── docker-compose.yml      # การตั้งค่าคอนเทนเนอร์ด้วย Docker
    ├── index.js
   └── package.json
```

---

## Getting Started (วิธีรันโปรเจกต์)

1. **Clone โปรเจกต์**
   ```bash
   git clone [https://github.com/sirawit-ai/StockPro.git](https://github.com/sirawit-ai/StockPro.git)
   cd StockPro
   ```

2. **ตั้งค่าฐานข้อมูล MySQL**
   นำเข้าไฟล์ SQL ทั้ง 3 ไฟล์ในโฟลเดอร์ `database/`:
   - `Products.sql`
   - `Inventory_logs.sql`
   - `Daily_summaries.sql`

3. **ตั้งค่าและรัน Backend (`server`)**
   ```bash
   cd server
   cp .env.example .env   # จากนั้นแก้ไขค่าการเชื่อมต่อฐานข้อมูลให้ตรงกับเครื่อง
   ```
   - **รันด้วย Node.js:**
     ```bash
     npm install
     node index.js
     ```
   - **รันด้วย Docker Compose:**
     ```bash
     docker-compose up --build
     ```

4. **เปิดใช้งาน Frontend**
   เปิดไฟล์ `Frontend/index.html` ผ่าน Live Server หรือเว็บเบราว์เซอร์

---

## Author

- **Sirawit Iawsuwan** — Information Technology Student, Kasetsart University Kamphaeng Saen Campus
- GitHub: [@sirawit-ai](https://github.com/sirawit-ai)
