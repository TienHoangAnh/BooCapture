# BOO CAPTURE - Photobooth Website

Một website photobooth chuyên nghiệp được xây dựng bằng **Next.js** và **React**, sẵn sàng deploy lên Vercel.

## 📋 Tính Năng

✨ **Responsive Design** - Hoạt động tốt trên mọi thiết bị  
💖 **Đánh Giá Dịch Vụ** - Form đánh giá 10 sao với xác nhận sinh nhật  
📊 **Panel Báo Cáo** - Quản lý đánh giá khách hàng, xuất CSV  
🎟️ **Ưu Đãi Khuyến Mãi** - Hiển thị các chương trình khuyến mãi  
📱 **Mobile Friendly** - Thiết kế di động tối ưu  

## 🛠️ Công Nghệ

- **Next.js 14** - React framework
- **React 18** - UI library
- **CSS Modules** - Styling
- **LocalStorage** - Lưu trữ dữ liệu

## 📦 Cài Đặt

### 1. Clone hoặc tải project
```bash
cd d:\BooCapture
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Chạy development server
```bash
npm run dev
```

Website sẽ mở tại: `http://localhost:3000`

## 🚀 Build cho Production

```bash
npm run build
npm start
```

## 📤 Deploy lên Vercel

### Cách 1: Sử dụng Vercel CLI

1. Cài Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow các hướng dẫn trên terminal

### Cách 2: Kết Nối GitHub (Khuyến Nghị)

1. Push project lên GitHub
2. Đăng nhập vào [Vercel](https://vercel.com)
3. Click "New Project" > Chọn repository
4. Click "Deploy"
5. Website sẽ tự động build và deploy

## 📁 Cấu Trúc Project

```
boo-capture/
├── pages/
│   ├── _app.js           # Next.js app config
│   ├── _document.js      # HTML document template
│   └── index.js          # Trang chủ
├── components/
│   └── BooApp.jsx        # Components chính (Form, Report, etc)
├── styles/
│   ├── globals.css       # CSS toàn cục
│   └── Home.module.css   # CSS cho trang chủ
├── public/               # Tài nguyên tĩnh
├── package.json          # Dependencies
├── next.config.js        # Next.js config
├── jsconfig.json         # Path aliases
├── vercel.json          # Vercel config
└── README.md            # Tài liệu này
```

## 🎯 Các Tính Năng Chính

### Trang Chủ
- Hero section với thông tin sự kiện
- Menu navigation sticky
- Nút CTA để đánh giá và xem ưu đãi

### Dịch Vụ
- Hiển thị 4 dịch vụ chính với icon
- Animation khi hover

### Ưu Đãi
- Voucher giảm giá 20K
- Ưu đãi đặc biệt cho khách sinh nhật

### Form Đánh Giá
- Nhập họ tên, số điện thoại
- Chọn ngày sinh (có xác nhận sinh nhật)
- Đánh giá 6 tiêu chí (10 sao mỗi tiêu chí)
- Comment tuỳ chọn
- Lưu vào localStorage

### Panel Báo Cáo (Admin)
- Click logo 5 lần để truy cập
- Xem tất cả đánh giá
- Lọc theo tháng
- Xuất dữ liệu CSV
- Xóa dữ liệu

## 🔐 Biến Môi Trường

Hiện tại project không cần biến env, nhưng nếu sau này cần thêm:

1. Tạo file `.env.local`
2. Thêm các biến:
```
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 📱 Tối Ưu Hóa

- Responsive CSS với media queries
- CSS Modules để tránh conflict styles
- Image optimization (nếu thêm ảnh sau)
- Code splitting tự động

## 🐛 Troubleshooting

### Port 3000 đã được sử dụng
```bash
npm run dev -- -p 3001
```

### Clear cache
```bash
rm -rf .next
npm run build
```

### LocalStorage không hoạt động
- Kiểm tra browser settings
- Đảm bảo website được load qua HTTP/HTTPS

## 📝 Ghi Chú

- Tất cả dữ liệu đánh giá được lưu trên browser (localStorage)
- Dữ liệu sẽ mất nếu clear browser cache
- Để lưu persistent, cần kết nối database

## 📞 Liên Hệ

📍 Dốc Kênh Vàng, Trung Kênh – Bắc Ninh  
📞 0852727868

---