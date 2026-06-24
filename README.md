# ทองขจี (Thongkhajee Rice) — Next.js Website

เว็บไซต์สำหรับแบรนด์ข้าวเปลือก **ทองขจี** ภายใต้ **บริษัท อานนท์อินเตอร์ไรซ์ จำกัด**

---

## 1. วิธีรันโปรเจกต์

### ติดตั้ง dependencies

```bash
npm install
```

### รัน development server

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

### Build สำหรับ production

```bash
npm run build
npm run start
```

---

## 2. แก้ไขข้อมูลบริษัท

ข้อมูลทั้งหมดรวมไว้ที่ไฟล์เดียว:

```
src/data/siteData.ts
```

แก้ไขค่าต่างๆ ในไฟล์นี้:

| ฟิลด์ | คำอธิบาย |
|-------|----------|
| `companyInfo.phone` | เบอร์โทรศัพท์ |
| `companyInfo.lineId` | Line ID หรือ Line OA |
| `companyInfo.facebookPage` | ลิงก์ Facebook Page |
| `companyInfo.address` | ที่อยู่บริษัท/โรงงาน |
| `companyInfo.registrationNumber` | เลขทะเบียนนิติบุคคล |
| `companyInfo.googleMapEmbed` | URL สำหรับ Google Map Embed |

---

## 3. เพิ่มภาพสินค้าจริง

วางไฟล์ภาพในโฟลเดอร์ `public/images/` โดยใช้ชื่อไฟล์ดังนี้:

| ไฟล์ | สินค้า |
|------|--------|
| `product-gamefowl-rice.jpg` | ข้าวเปลือกไก่ชน |
| `product-short-grain.jpg` | ข้าวเปลือกเมล็ดสั้น |
| `product-long-grain.jpg` | ข้าวเปลือกเมล็ดยาว |
| `product-pet-rice.jpg` | ข้าวสำหรับสัตว์เลี้ยง |

แนะนำขนาดภาพ: **800×600px** หรือ aspect ratio **4:3**

จากนั้นแก้ไข `src/components/ProductCard.tsx` เพิ่ม `<Image>` component จาก `next/image` แทนที่ placeholder:

```tsx
import Image from 'next/image'

// แทนที่ div placeholder ด้วย:
<Image
  src={product.image}
  alt={product.name}
  fill
  className="object-cover"
/>
```

---

## 4. เชื่อมต่อฟอร์มติดต่อกับ Formspree

1. สมัครที่ [https://formspree.io](https://formspree.io) และสร้าง form ใหม่
2. คัดลอก Form ID (เช่น `xabcdefg`)
3. เปิดไฟล์ `src/components/ContactSection.tsx`
4. แก้ไขฟังก์ชัน `handleSubmit`:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
  if (response.ok) {
    setSubmitted(true)
  }
}
```

---

## โครงสร้างโปรเจกต์

```
src/
├── app/
│   ├── layout.tsx       # Root layout, fonts, metadata
│   ├── page.tsx         # หน้าหลัก (รวม sections ทั้งหมด)
│   └── globals.css      # Global styles + Tailwind
├── components/
│   ├── Header.tsx       # Sticky header + mobile menu
│   ├── Hero.tsx         # Hero section
│   ├── TrustHighlights.tsx  # 4 highlights cards
│   ├── About.tsx        # เกี่ยวกับเรา
│   ├── Products.tsx     # Products grid
│   ├── ProductCard.tsx  # Product card component
│   ├── ProcessSection.tsx   # 5-step process
│   ├── WhyChooseUs.tsx  # 6 reasons grid
│   ├── Credibility.tsx  # Company info table
│   ├── ContactSection.tsx   # Contact form + info
│   └── Footer.tsx       # Footer
└── data/
    └── siteData.ts      # ข้อมูลทั้งหมด (แก้ไขที่นี่)
```

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts: Prompt** (Thai/English)
