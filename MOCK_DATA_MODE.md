# 🚀 CCQ Investment - Getting Started (Mock Data Mode)

## 📋 Overview

This project now works in **two modes**:

1. **Mock Data Mode** (Default) - Works immediately without database setup
2. **Production Mode** - With Supabase PostgreSQL

## 🎯 Quick Start (Mock Data Mode - No Database Needed)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Generate Prisma Client

```bash
# For Windows with potential SSL issues:
$env:NODE_TLS_REJECT_UNAUTHORIZED='0'
npx prisma generate
```

### Step 3: Run Development Server

```bash
npm run dev
```

### Step 4: View Demo

- **Home Page:** http://localhost:3000
- **Demo Dashboard:** http://localhost:3000/demo ✨
- **API Endpoint:** http://localhost:3000/api/fmarket/funds

### 📝 Demo Credentials

```
Email: demo@ccq-investment.com
Password: demo123456
```

## 🎨 What You Get with Mock Data

The demo dashboard displays:

- **Portfolio Summary:**
  - ✅ Total value: ₫1.1 billion
  - ✅ 4 funds: VESAF, DCDS, TCBF, VNDBF
  - ✅ 2 broker accounts: VCBS, SSI
  - ✅ Performance: +34.23% YTD

- **Holdings Table:**
  - ✅ Fund symbols and categories
  - ✅ Real mock prices and values
  - ✅ Gain/loss calculations
  - ✅ Individual lot tracking

- **Goals Section:**
  - ✅ Mua Nhà (Buy House): 9% progress
  - ✅ Mua Xe (Buy Car): 56% progress
  - ✅ Nghỉ Hưu (Retirement): 11% progress

- **Recent Transactions:**
  - ✅ Buy/Sell/Dividend transactions
  - ✅ Transaction history with dates
  - ✅ Amount calculations

- **API Integration:**
  - ✅ Mock Fmarket API endpoints
  - ✅ Fund data fetching
  - ✅ Ready for real API integration

## 🔄 Switching to Production Mode (Supabase)

When you're ready to set up a real database:

### 1. Create Supabase Account

- Go to [supabase.com](https://supabase.com)
- Create a new project
- Get your connection string

### 2. Update `.env`

```env
# Copy DATABASE_URL from Supabase
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"
```

### 3. Initialize Database

```bash
# Push schema to database
npx prisma db push

# Seed with mock data
npm run db:seed
```

### 4. Update API Calls

The `demo/page.tsx` automatically detects if database is available:
- ✅ If DATABASE_URL is set and valid → Uses real database
- ✅ If DATABASE_URL is missing/invalid → Falls back to mock data

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── demo/page.tsx         # Demo dashboard (mock or real data)
│   └── api/
│       ├── fmarket/
│       │   ├── funds/        # GET /api/fmarket/funds
│       │   └── sync/         # POST /api/fmarket/sync
│       └── ...
├── lib/
│   ├── prisma.ts             # Prisma client
│   ├── fmarket-api.ts        # Fmarket API wrapper (mock & real)
│   └── utils.ts              # Utility functions
└── ...
```

## 🔧 Key Files Modified for Mock Data

### 1. `src/app/demo/page.tsx`
- Contains `mockUser` object with realistic data
- Tries database first, falls back to mock if unavailable
- No errors displayed to user

### 2. `prisma/seed.ts`
- Checks for DATABASE_URL before attempting seed
- Clear error message if database not configured
- Uses pre-hashed password (no bcrypt dependency needed)

### 3. `src/lib/fmarket-api.ts`
- `MockFmarketAPI` class for development
- `mockFmarketData` with real fund information
- Automatically used when FMARKET_API_KEY not set

## 📊 Mock Data Details

### Funds
```
VESAF - ₫433,090.60  (Open End)
DCDS  - ₫106,117.30  (Closed End)
TCBF  - ₫49,160.09   (Closed End)
VNDBF - ₫12,500.00   (Open End)
```

### Portfolio Distribution
```
VESAF: ₫1,704M (55%)
TCBF:  ₫491M   (32%)
VNDBF: ₫237M   (11%)
DCDS:  ₫99M    (2%)
```

### Account Split
```
VCBS (Quỹ Cổ Phiếu):
  - VESAF: ₫1,704M
  - DCDS:  ₫99M

SSI (Quỹ Trái Phiếu):
  - TCBF:  ₫491M
  - VNDBF: ₫237M
```

## 🧪 Testing API Endpoints

### Get All Funds
```bash
curl http://localhost:3000/api/fmarket/funds
```

### Get Specific Fund
```bash
curl http://localhost:3000/api/fmarket/funds?symbol=VESAF
```

### Expected Response
```json
{
  "symbol": "VESAF",
  "name": "QUỸ ĐẦU TƯ CỔ PHIẾU TIẾP CẬN THỊ TRƯỜNG VINACAPITAL",
  "nav": 433090.60,
  "navDate": "2025-12-16",
  "change": -1028.07,
  "changePercent": -0.24,
  "aum": 415001000.98
}
```

## 🚀 Next Development Steps

### Phase 2: Ready to Build
1. **Authentication** - NextAuth.js setup (scaffolding ready)
2. **User Settings** - Update theme, notifications
3. **CRUD Operations** - Add new holdings, transactions
4. **Charts & Analytics** - Implement Recharts visualizations
5. **Email Import** - Parse transaction emails
6. **Real Fmarket API** - Integrate when API key available

### Phase 3: Advanced Features
1. **Admin Dashboard** - User management
2. **Reporting** - PDF exports, tax reports
3. **Mobile App** - React Native version
4. **Advanced Analytics** - Sector analysis, rebalancing suggestions
5. **Notifications** - Email/SMS alerts

## 💡 Development Tips

### Running with Real Database

```bash
# After setting DATABASE_URL
npx prisma db push      # Update schema
npm run db:seed         # Populate data
npm run dev             # Start with real data
```

### Viewing Database with Prisma Studio

```bash
npm run db:studio
# Opens http://localhost:5555
```

### Checking API Responses

```bash
# Terminal 1
npm run dev

# Terminal 2 (PowerShell)
Invoke-WebRequest -Uri "http://localhost:3000/api/fmarket/funds?symbol=VESAF" -UseBasicParsing | ConvertFrom-Json | Format-List
```

## 📚 Environment Variables

### Mock Data (Default)
```env
# No DATABASE_URL needed - uses mock data
NODE_ENV=development
```

### With Database
```env
DATABASE_URL=postgresql://...
NODE_ENV=development
```

### With Real Fmarket API
```env
FMARKET_API_KEY=your-api-key
FMARKET_API_URL=https://api.fmarket.vn
```

## ❓ FAQ

### Q: Do I need Supabase to start?
**A:** No! The project works perfectly with mock data out of the box.

### Q: Can I switch between mock and real data?
**A:** Yes! The app automatically detects DATABASE_URL and uses real data if available.

### Q: What if I get a Prisma error?
**A:** The demo page handles database errors gracefully and falls back to mock data.

### Q: How do I integrate with real Fmarket API later?
**A:** 
1. Get API key from Fmarket
2. Update `FMARKET_API_KEY` in `.env`
3. The `/api/fmarket/sync` endpoint will use real API instead of mock

## 🆘 Troubleshooting

### Error: "ENOENT: no such file or directory"
```bash
npm install
npx prisma generate
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Prisma Client errors
```bash
rm -r node_modules/.prisma
npx prisma generate
```

## 📞 Support

Check these files for more info:
- [README.md](README.md) - Full documentation
- [QUICKSTART.md](QUICKSTART.md) - Database setup guide
- [src/app/demo/page.tsx](src/app/demo/page.tsx) - Demo implementation

---

**Ready to build?** Start with `npm run dev` and visit http://localhost:3000/demo! 🎉
