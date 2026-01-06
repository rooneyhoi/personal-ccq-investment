# 🚀 Quick Start Guide

## Bước 1: Setup Database (Supabase - Khuyên dùng)

### Option A: Dùng Supabase (Free, Recommended)

1. Đăng ký tài khoản tại [supabase.com](https://supabase.com)
2. Tạo project mới
3. Lấy connection string:
   - Vào Settings → Database
   - Copy "Connection string" (URI)
   - Thay `[YOUR-PASSWORD]` bằng password bạn đặt

4. Cập nhật `.env`:
```env
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
```

### Option B: Dùng Local PostgreSQL

1. Cài PostgreSQL
2. Tạo database:
```bash
createdb ccq_investment
```

3. Cập nhật `.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/ccq_investment"
```

## Bước 2: Install Dependencies

```bash
npm install
```

## Bước 3: Setup Database Schema

```bash
# Tạo SSL bypass (nếu bị lỗi certificate)
$env:NODE_TLS_REJECT_UNAUTHORIZED='0'

# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push
```

## Bước 4: Seed Mock Data

```bash
npm run db:seed
```

Output sẽ hiển thị:
- ✅ Created user: demo@ccq-investment.com
- ✅ Created 2 broker accounts
- ✅ Created 4 funds
- ✅ Created 4 lots
- ✅ Created transactions
- ✅ Created goals

## Bước 5: Run Development Server

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000)

## 🎯 Demo Credentials

```
Email: demo@ccq-investment.com
Password: demo123456
```

## 📍 Các Trang Quan Trọng

- `/` - Landing page
- `/demo` - Dashboard với mock data
- `/api/fmarket/funds` - API endpoint (Mock)
- `/api/fmarket/funds?symbol=VESAF` - Get fund detail

## 🔧 Troubleshooting

### Lỗi: SSL Certificate

```bash
# Windows PowerShell
$env:NODE_TLS_REJECT_UNAUTHORIZED='0'
npx prisma generate
```

### Lỗi: Prisma Client not found

```bash
npx prisma generate
```

### Lỗi: Database connection

Kiểm tra:
1. DATABASE_URL trong .env đúng chưa
2. PostgreSQL/Supabase đang chạy chưa
3. Firewall có block không

### Seed không có data

```bash
# Xóa data cũ và seed lại
npx prisma db push --force-reset
npm run db:seed
```

## 📊 Prisma Studio (Database UI)

```bash
npm run db:studio
```

Mở [http://localhost:5555](http://localhost:5555) để xem database

## 🔌 Fmarket API Integration

Hiện tại app dùng **Mock API** (fake data).

Để dùng Fmarket API thật:
1. Đăng ký API key tại Fmarket.vn
2. Cập nhật `.env`:
```env
FMARKET_API_KEY=your-api-key
FMARKET_API_URL=https://api.fmarket.vn
```

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── page.tsx           # Landing page
│   │   ├── demo/page.tsx      # Demo dashboard
│   │   └── api/fmarket/       # Fmarket API routes
│   ├── lib/
│   │   ├── prisma.ts          # Prisma client
│   │   ├── fmarket-api.ts     # Fmarket integration
│   │   └── utils.ts           # Utilities
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Mock data seed
└── package.json
```

## 🎨 Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL (Supabase)
- Recharts (Coming soon)

## 📝 Next Steps

1. ✅ Landing page & Demo dashboard
2. ⏳ Authentication (NextAuth.js)
3. ⏳ Full dashboard UI
4. ⏳ Charts & Analytics
5. ⏳ Real Fmarket API integration
6. ⏳ Admin panel

## 💡 Helpful Commands

```bash
npm run dev          # Start dev server
npm run build        # Build production
npm run start        # Start production
npm run db:push      # Update database schema
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed mock data
```

## 🆘 Need Help?

Check [README.md](README.md) for full documentation.
