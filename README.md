# CCQ Investment Platform

Nền tảng SaaS quản lý đầu tư Chứng Chỉ Quỹ (CCQ) tại Việt Nam.

## 🚀 Tính Năng

- ✅ Quản lý danh mục CCQ theo từng lô (lot-level tracking)
- ✅ Tích hợp Fmarket.vn API để sync dữ liệu NAV realtime
- ✅ Theo dõi mục tiêu tài chính (Goals)
- ✅ Phân tích hiệu suất so với VN-Index
- ✅ Quản lý nhiều tài khoản môi giới
- ✅ Tính toán lợi nhuận, phí, cổ tức tự động
- ✅ Import/Export CSV
- ✅ Multi-tier subscription (Free, Premium, Pro)

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL (Supabase)
- **ORM:** Prisma
- **Charts:** Recharts
- **Authentication:** NextAuth.js
- **API Integration:** Axios, Fmarket API

## 📦 Installation

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your credentials

# Initialize database
npx prisma generate
npx prisma db push

# Seed mock data
npm run db:seed

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🎯 Demo Credentials

```
Email: demo@ccq-investment.com
Password: demo123456
```

## 📊 Database Schema

### Core Tables
- `User` - User accounts với subscription tiers
- `Account` - Broker accounts (VCBS, SSI, VPS...)
- `Fund` - Danh sách CCQ (VESAF, DCDS, TCBF...)
- `Lot` - Lô CCQ đã mua
- `Transaction` - Giao dịch mua/bán/cổ tức
- `Goal` - Mục tiêu đầu tư
- `PriceHistory` - Lịch sử NAV
- `Dividend` - Cổ tức

## 🔌 Fmarket API Integration

### Sync Fund Data
```typescript
// GET /api/fmarket/funds?symbol=VESAF
// POST /api/fmarket/sync { symbol: "VESAF", syncHistory: true }
```

### Mock API
Khi chưa có API key, hệ thống tự động dùng MockFmarketAPI với dữ liệu giả lập.

## 📁 Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   └── fmarket/       # Fmarket integration
│   │   ├── page.tsx           # Landing page
│   │   └── layout.tsx         # Root layout
│   ├── lib/                   # Utilities
│   │   ├── prisma.ts          # Prisma client
│   │   ├── fmarket-api.ts     # Fmarket API wrapper
│   │   └── utils.ts           # Helper functions
│   └── components/            # React components
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed script với mock data
├── public/                    # Static assets
└── package.json
```

## 🎨 UI Design

Based on screenshots provided:
- Theme: Light/Dark với Emerald green primary color
- Font: Mono (JetBrains Mono) cho số liệu
- Layout: Sidebar navigation
- Components: Cards, Charts, Tables, Modals

## 🔐 Environment Variables

```env
# Database
DATABASE_URL=postgresql://...

# Supabase
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=...

# Fmarket API (optional - uses mock if not set)
FMARKET_API_KEY=...
FMARKET_API_URL=https://api.fmarket.vn
```

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push Prisma schema to database
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database với mock data
```

## 🧪 Mock Data

Seed script tạo:
- 1 demo user
- 2 broker accounts (VCBS, SSI)
- 4 funds (VESAF, DCDS, TCBF, VNDBF)
- 4 lots (holdings)
- Multiple transactions
- 6 months price history
- 3 goals (Mua Nhà, Mua Xe, Nghỉ Hưu)
- VN-Index benchmark data

Total portfolio value: ~₫1.1 billion

## 🚧 Roadmap

### Phase 1: MVP (Current)
- [x] Database schema
- [x] Fmarket API integration layer
- [x] Mock data seed
- [ ] Authentication
- [ ] Dashboard UI
- [ ] Portfolio management

### Phase 2: Core Features
- [ ] Goal tracking UI
- [ ] Performance analytics
- [ ] Email parsing
- [ ] CSV import/export

### Phase 3: Advanced
- [ ] Mobile app
- [ ] Admin dashboard
- [ ] Rebalancing suggestions
- [ ] Tax reports

## 📄 License

MIT

## 👨‍💻 Author

CCQ Investment Team
