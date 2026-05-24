# 🚀 Quick Start - Bắt Đầu Nhanh

## 📋 Danh Sách Công Việc

### 1️⃣ Cài Đặt & Chạy Locally

```bash
# Vào thư mục project
cd d:\BooCapture

# Cài dependencies
npm install

# Chạy development server
npm run dev
```

Mở browser vào: **http://localhost:3000**

### 2️⃣ Test Tính Năng

✅ **Navbar**: Click các link để scroll
✅ **Form Đánh Giá**: Điền test data và submit
✅ **Admin Panel**: Click logo 5 lần để mở báo cáo
✅ **CSV Export**: Xuất dữ liệu từ panel

### 3️⃣ Customize Project (Tuỳ Chọn)

Edit các file sau để thay đổi:

| File | Nội Dung |
|------|----------|
| `pages/index.js` | Nội dung trang |
| `components/BooApp.jsx` | Components |
| `styles/Home.module.css` | Styling |

### 4️⃣ Deploy lên Vercel

**Option A: Cách Nhanh Nhất (GitHub + Vercel)**

```bash
# 1. Init git & push lên GitHub
git init
git add .
git commit -m "BOO CAPTURE"
git remote add origin https://github.com/YOUR_USERNAME/boo-capture
git push -u origin main

# 2. Vào https://vercel.com
# Click "Add New Project" > Import GitHub repo
# Đợi deploy xong ✅
```

**Option B: Dùng Vercel CLI**

```bash
npm install -g vercel
vercel
# Follow hướng dẫn trên terminal
```

---

## 📁 Project Structure

```
d:\BooCapture\
├── pages/
│   ├── index.js              👈 Trang chủ
│   ├── _app.js               👈 App config
│   └── _document.js          👈 HTML template
│
├── components/
│   └── BooApp.jsx            👈 Components
│
├── styles/
│   ├── globals.css           👈 CSS chung
│   └── Home.module.css       👈 CSS trang chủ
│
├── package.json              👈 Dependencies
├── next.config.js            👈 Next.js config
├── vercel.json               👈 Vercel config
└── README.md                 👈 Documentation
```

---

## 🎯 Chức Năng Chính

| Tính Năng | Vị Trí |
|-----------|--------|
| 🏠 Hero Section | Section #home |
| 📸 Dịch Vụ | Section #services |
| 🎟️ Ưu Đãi | Section #offers |
| 💖 Form Đánh Giá | Section #review |
| 📞 Liên Hệ | Section #contact |
| 📊 Admin Panel | Click logo 5 lần |

---

## ⚙️ Cấu Hình

### Thay Đổi Thông Tin Cơ Bản

Edit `pages/index.js`:

```javascript
// Đổi ngày khai trương
<div className={styles.infoValue}>24/05/2026</div>

// Đổi địa chỉ
<div className={styles.infoLabel}>Trung Kênh – Bắc Ninh</div>

// Đổi số điện thoại
<a href="tel:0852727868">
```

### Thay Đổi Dịch Vụ

Edit `pages/index.js`, tìm mảng `SERVICES`:

```javascript
const SERVICES = [
  { 
    icon: "📸", 
    title: "Ảnh chất lượng cao", 
    desc: "..." 
  },
  // Thêm hoặc sửa ở đây
];
```

### Thay Màu Chủ Đề

Edit `styles/Home.module.css`:

- `#c0135e` - Màu chính (hồng)
- `#ec4899` - Màu gradient
- `#f472b6` - Màu phụ

---

## 🔗 Các Biến Môi Trường

Nếu cần thêm sau:

1. Tạo `.env.local`
2. Thêm biến:
   ```
   NEXT_PUBLIC_API_URL=https://api.example.com
   ```
3. Access trong code:
   ```javascript
   const apiUrl = process.env.NEXT_PUBLIC_API_URL
   ```

---

## 📱 Responsive

Website tự động responsive trên:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 🖥️ Desktop (1024px+)

---

## 💾 Build & Production

```bash
# Build production
npm run build

# Preview production locally
npm start

# Run linter
npm run lint
```

---

## 📚 Tài Liệu Khác

- **[README.md](./README.md)** - Tài liệu chi tiết
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Hướng dẫn deploy Vercel
- **[next.js Docs](https://nextjs.org/docs)** - Tài liệu Next.js
- **[Vercel Docs](https://vercel.com/docs)** - Tài liệu Vercel

---

## ❓ Câu Hỏi Thường Gặp

**Q: Dữ liệu đánh giá lưu ở đâu?**
A: Lưu trong localStorage của browser

**Q: Có thể thêm database không?**
A: Có, có thể thêm MongoDB, PostgreSQL, hoặc Firebase sau

**Q: Có thể thay đổi số port?**
A: Có: `npm run dev -- -p 3001`

**Q: Website sẽ miễn phí trên Vercel?**
A: Có, Vercel free tier đủ cho bạn

---

## 🎬 Bước Tiếp Theo

1. ✅ Chạy locally và test
2. ✅ Customize nội dung
3. ✅ Deploy lên Vercel
4. ✅ Setup custom domain (nếu có)
5. ✅ Monitor analytics

---

**Cần giúp gì thêm? Xem tài liệu hoặc mở issue! 🚀**
