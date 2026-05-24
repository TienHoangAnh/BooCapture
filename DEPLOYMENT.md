# 📤 Hướng Dẫn Deploy Lên Vercel

Đây là hướng dẫn chi tiết để deploy BOO CAPTURE lên Vercel.

## ✅ Yêu Cầu

- Tài khoản GitHub, GitLab, hoặc Bitbucket
- Tài khoản Vercel (miễn phí tại https://vercel.com)
- Git cài đặt trên máy

## 🚀 Phương Pháp 1: Deploy từ GitHub (Khuyến Nghị)

### Bước 1: Push Code lên GitHub

```bash
# Vào thư mục project
cd d:\BooCapture

# Khởi tạo git repository
git init

# Thêm tất cả files
git add .

# Commit
git commit -m "Initial commit: BOO CAPTURE project"

# Thêm remote repository (thay YOUR_USERNAME và YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/boo-capture.git

# Push code lên
git branch -M main
git push -u origin main
```

### Bước 2: Connect với Vercel

1. Truy cập https://vercel.com/dashboard
2. Click **"Add New..."** > **"Project"**
3. Chọn **"Import Git Repository"**
4. Paste URL repository GitHub:
   ```
   https://github.com/YOUR_USERNAME/boo-capture
   ```
5. Click **"Import"**

### Bước 3: Configure Project

Vercel sẽ tự động detect Next.js project. Các setting mặc định:

| Cài Đặt | Giá Trị |
|---------|--------|
| **Framework Preset** | Next.js |
| **Root Directory** | ./ |
| **Build Command** | next build |
| **Output Directory** | .next |
| **Install Command** | npm install |

**Không cần thay đổi**, click **"Deploy"**

### Bước 4: Chờ Deploy Hoàn Thành

- Vercel sẽ tự động build và deploy
- Khi xong, bạn sẽ nhận được URL công khai

✅ **Xong! Website của bạn đã live!**

---

## 🚀 Phương Pháp 2: Deploy từ Vercel CLI

### Bước 1: Cài Vercel CLI

```bash
npm install -g vercel
```

### Bước 2: Login vào Vercel

```bash
vercel login
```

Sẽ mở browser để bạn đăng nhập

### Bước 3: Deploy

```bash
cd d:\BooCapture
vercel
```

**Trả lời các câu hỏi:**
- "Set up and deploy?" → **y**
- "Which scope do you want to deploy to?" → Chọn tài khoản của bạn
- "Link to existing project?" → **n** (lần đầu)
- "What's your project's name?" → **boo-capture**
- "In which directory is your code located?" → **.** (current directory)
- "Want to modify these settings?" → **n**

**Chờ deploy hoàn thành** - sẽ nhận URL sau khi xong

---

## 📝 Custom Domain

### Thêm Domain Riêng (sau khi deploy)

1. Trong Vercel Dashboard, mở project **boo-capture**
2. Vào **Settings** > **Domains**
3. Click **"Add Domain"**
4. Nhập domain của bạn (ví dụ: `boocapture.com`)
5. Follow hướng dẫn DNS từ nhà cung cấp domain

---

## 🔄 Tự Động Deploy Khi Push Code

Nếu dùng GitHub:

1. Sau khi connect với Vercel, **mọi push lên main** sẽ tự động build & deploy
2. Xem logs deployment tại Vercel Dashboard

---

## 🔍 Theo Dõi Deployment

### Xem Logs

```bash
vercel logs
```

### Xem Status

1. Vào https://vercel.com/dashboard
2. Click vào project **boo-capture**
3. Xem tab **"Deployments"**

---

## ⚙️ Environment Variables (nếu cần)

### Thêm Environment Variables:

1. Vào project > **Settings** > **Environment Variables**
2. Thêm biến (ví dụ: `NEXT_PUBLIC_API_URL`)
3. Save và redeploy

```bash
vercel redeploy
```

---

## 🐛 Troubleshooting

### Build Failure

```bash
# Xem chi tiết lỗi
vercel logs --follow

# Redeploy với verbose mode
vercel --prod
```

### Project Không Load

- Check mục **Deployments** để xem error messages
- Xác nhận port 3000 không bị chiếm

### LocalStorage Mất Dữ Liệu

Sau khi deploy, dữ liệu trong localStorage vẫn được giữ trên từng browser riêng biệt.

---

## 📊 Monitoring & Analytics

### Enable Vercel Analytics

1. Dashboard > Project > **Settings** > **Analytics**
2. Toggle **Enable**
3. Xem Web Vitals của website

---

## 🎯 Checklist Trước Deploy

- [ ] Code hoạt động tốt locally (`npm run dev`)
- [ ] Không có lỗi console/build
- [ ] `.gitignore` đã setup
- [ ] `package.json` có đầy đủ dependencies
- [ ] `next.config.js` được configure
- [ ] Tất cả paths import dùng `@/` alias

---

## 💡 Tips

1. **Alias URL Vercel**: Tạo alias dễ nhớ trong Dashboard
2. **Preview Deploys**: Mỗi PR sẽ có preview URL riêng
3. **Rollback**: Có thể rollback về version cũ trong Deployments tab
4. **Custom Logs**: Kiểm tra Vercel Analytics để monitor performance

---

## 📞 Hỗ Trợ

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs

---

**Chúc bạn deploy thành công! 🎉**
