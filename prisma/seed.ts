/// <reference path="../node_modules/@prisma/client/index.d.ts" />
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');
  
  // Check if DATABASE_URL is set
  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL is not set in .env file');
    console.log('📝 Please configure your database and set DATABASE_URL');
    console.log('   Example: DATABASE_URL="postgresql://user:password@localhost:5432/ccq_investment"');
    process.exit(1);
  }

  // Clean database
  await prisma.transaction.deleteMany();
  await prisma.lot.deleteMany();
  await prisma.dividend.deleteMany();
  await prisma.priceHistory.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.fund.deleteMany();
  await prisma.account.deleteMany();
  await prisma.userSettings.deleteMany();
  await prisma.user.deleteMany();
  await prisma.benchmark.deleteMany();

  // Create demo user
  // Password: demo123456 (pre-hashed with bcrypt)
  const user = await prisma.user.create({
    data: {
      email: 'demo@ccq-investment.com',
      name: 'Nguyễn Văn Demo',
      phone: '0912345678',
      passwordHash: '$2b$10$JI4eVv7fWfCSCH1w8RD3S.bVyglTiVx5HU5W8CJHdJL5Kxy8u8KZO',
      subscriptionTier: 'PREMIUM',
      settings: {
        create: {
          theme: 'light',
          fontFamily: 'mono',
          colorScheme: 'emerald',
        },
      },
    },
  });

  console.log('✅ Created user:', user.email);

  // Create broker accounts
  const vcbsAccount = await prisma.account.create({
    data: {
      userId: user.id,
      brokerName: 'VCBS',
      accountNumber: '001C123456',
      accountName: 'Quỹ Cổ Phiếu',
      syncEnabled: true,
    },
  });

  const ssiAccount = await prisma.account.create({
    data: {
      userId: user.id,
      brokerName: 'SSI',
      accountNumber: '002D789012',
      accountName: 'Quỹ Trái Phiếu',
      syncEnabled: false,
    },
  });

  console.log('✅ Created 2 broker accounts');

  // Create funds
  const vesaf = await prisma.fund.create({
    data: {
      symbol: 'VESAF',
      name: 'QUỸ ĐẦU TƯ CỔ PHIẾU TIẾP CẬN THỊ TRƯỜNG VINACAPITAL',
      fundType: 'OPEN_END',
      providerName: 'VinaCapital',
      currentNav: 433090.60,
      previousNav: 434118.67,
      navDate: new Date('2025-12-16'),
      inceptionDate: new Date('2013-01-01'),
      aum: 415001000.98,
      managementFee: 0.0150,
      category: 'Cổ Phiếu',
      sector: 'Financial Services',
      fmarketEnabled: true,
    },
  });

  const dcds = await prisma.fund.create({
    data: {
      symbol: 'DCDS',
      name: 'QUỸ ĐẦU TƯ CHỨNG KHOÁN NĂNG ĐỘNG DC',
      fundType: 'CLOSED_END',
      providerName: 'Dragon Capital',
      currentNav: 106117.30,
      previousNav: 106868.72,
      navDate: new Date('2025-12-10'),
      inceptionDate: new Date('2015-08-01'),
      aum: 98823419.29,
      managementFee: 0.0175,
      category: 'Cổ Phiếu',
      sector: 'Technology',
      fmarketEnabled: true,
    },
  });

  const tcbf = await prisma.fund.create({
    data: {
      symbol: 'TCBF',
      name: 'QUỸ ĐẦU TƯ CỔ PHIẾU TCB',
      fundType: 'CLOSED_END',
      providerName: 'Techcombank',
      currentNav: 49160.09,
      previousNav: 49000.00,
      navDate: new Date('2025-12-15'),
      inceptionDate: new Date('2014-06-01'),
      aum: 655662602.07,
      managementFee: 0.0125,
      category: 'Cổ Phiếu',
      sector: 'Financial Services',
      fmarketEnabled: true,
    },
  });

  const vndbf = await prisma.fund.create({
    data: {
      symbol: 'VNDBF',
      name: 'QUỸ ĐẦU TƯ TRÁI PHIẾU VIỆT NAM',
      fundType: 'OPEN_END',
      providerName: 'VNDIRECT',
      currentNav: 12500.00,
      previousNav: 12480.00,
      navDate: new Date('2025-12-16'),
      inceptionDate: new Date('2016-03-01'),
      aum: 238025157.60,
      managementFee: 0.0100,
      category: 'Trái Phiếu',
      sector: 'Fixed Income',
      fmarketEnabled: true,
    },
  });

  console.log('✅ Created 4 funds');

  // Create price history (last 6 months)
  const generatePriceHistory = async (fund: any, baseNav: number, volatility: number) => {
    const history = [];
    const startDate = new Date('2025-06-01');
    const endDate = new Date('2025-12-16');
    
    let currentNav = baseNav * 0.85; // Start at 85% of current
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      // Skip weekends
      if (d.getDay() === 0 || d.getDay() === 6) continue;
      
      // Random walk with upward trend
      const change = (Math.random() - 0.45) * volatility;
      currentNav = currentNav * (1 + change);
      
      history.push({
        fundId: fund.id,
        date: new Date(d),
        nav: Number(currentNav.toFixed(4)),
        source: 'fmarket',
      });
    }
    
    return history;
  };

  await prisma.priceHistory.createMany({
    data: [
      ...(await generatePriceHistory(vesaf, 433090, 0.015)),
      ...(await generatePriceHistory(dcds, 106117, 0.020)),
      ...(await generatePriceHistory(tcbf, 49160, 0.012)),
      ...(await generatePriceHistory(vndbf, 12500, 0.003)),
    ],
  });

  console.log('✅ Created price history');

  // Create lots (holdings)
  const lot1 = await prisma.lot.create({
    data: {
      userId: user.id,
      fundId: vesaf.id,
      accountId: vcbsAccount.id,
      quantity: 3931.14,
      purchasePrice: 428500.00,
      purchaseDate: new Date('2025-01-01'),
      purchaseFee: 40.00,
      remainingQty: 3931.14,
      costBasis: 112037490.00,
      status: 'active',
    },
  });

  const lot2 = await prisma.lot.create({
    data: {
      userId: user.id,
      fundId: dcds.id,
      accountId: vcbsAccount.id,
      quantity: 935.41,
      purchasePrice: 89956.00,
      purchaseDate: new Date('2025-08-01'),
      purchaseFee: 330.00,
      remainingQty: 935.41,
      costBasis: 84145741.96,
      status: 'active',
    },
  });

  const lot3 = await prisma.lot.create({
    data: {
      userId: user.id,
      fundId: tcbf.id,
      accountId: ssiAccount.id,
      quantity: 10000,
      purchasePrice: 45000.00,
      purchaseDate: new Date('2025-03-15'),
      purchaseFee: 200.00,
      remainingQty: 10000,
      costBasis: 450000200.00,
      status: 'active',
    },
  });

  const lot4 = await prisma.lot.create({
    data: {
      userId: user.id,
      fundId: vndbf.id,
      accountId: ssiAccount.id,
      quantity: 19000,
      purchasePrice: 12300.00,
      purchaseDate: new Date('2025-02-10'),
      purchaseFee: 150.00,
      remainingQty: 19000,
      costBasis: 233700150.00,
      status: 'active',
    },
  });

  console.log('✅ Created 4 lots');

  // Create transactions
  await prisma.transaction.createMany({
    data: [
      {
        userId: user.id,
        lotId: lot1.id,
        accountId: vcbsAccount.id,
        type: 'BUY',
        fundSymbol: 'VESAF',
        quantity: 3931.14,
        price: 428500.00,
        amount: 1684383490.00,
        fee: 40.00,
        transactionDate: new Date('2025-01-01'),
        settlementDate: new Date('2025-01-03'),
      },
      {
        userId: user.id,
        lotId: lot2.id,
        accountId: vcbsAccount.id,
        type: 'BUY',
        fundSymbol: 'DCDS',
        quantity: 935.41,
        price: 89956.00,
        amount: 84145741.96,
        fee: 330.00,
        transactionDate: new Date('2025-08-01'),
        settlementDate: new Date('2025-08-03'),
      },
      {
        userId: user.id,
        lotId: lot3.id,
        accountId: ssiAccount.id,
        type: 'BUY',
        fundSymbol: 'TCBF',
        quantity: 10000,
        price: 45000.00,
        amount: 450000000.00,
        fee: 200.00,
        transactionDate: new Date('2025-03-15'),
        settlementDate: new Date('2025-03-17'),
      },
      {
        userId: user.id,
        lotId: lot4.id,
        accountId: ssiAccount.id,
        type: 'BUY',
        fundSymbol: 'VNDBF',
        quantity: 19000,
        price: 12300.00,
        amount: 233700000.00,
        fee: 150.00,
        transactionDate: new Date('2025-02-10'),
        settlementDate: new Date('2025-02-12'),
      },
      // Dividend transactions
      {
        userId: user.id,
        accountId: ssiAccount.id,
        type: 'DIVIDEND',
        fundSymbol: 'TCBF',
        quantity: 10000,
        price: 4916.00,
        amount: 49160090.00,
        fee: 0,
        transactionDate: new Date('2025-06-30'),
        notes: 'Cổ tức định kỳ Q2/2025',
      },
      {
        userId: user.id,
        accountId: vcbsAccount.id,
        type: 'DIVIDEND',
        fundSymbol: 'VESAF',
        quantity: 3931.14,
        price: 1114.00,
        amount: 4380090.00,
        fee: 0,
        transactionDate: new Date('2025-09-30'),
        notes: 'Cổ tức định kỳ Q3/2025',
      },
    ],
  });

  console.log('✅ Created transactions');

  // Create dividends
  await prisma.dividend.createMany({
    data: [
      {
        fundId: tcbf.id,
        exDate: new Date('2025-06-25'),
        paymentDate: new Date('2025-06-30'),
        amountPerUnit: 4916.00,
        type: 'cash',
        status: 'paid',
      },
      {
        fundId: vesaf.id,
        exDate: new Date('2025-09-25'),
        paymentDate: new Date('2025-09-30'),
        amountPerUnit: 1114.00,
        type: 'cash',
        status: 'paid',
      },
    ],
  });

  console.log('✅ Created dividends');

  // Create goals
  await prisma.goal.createMany({
    data: [
      {
        userId: user.id,
        name: 'Mua Nhà',
        targetAmount: 5000000000.00,
        currentAmount: 465221543.15,
        deadline: new Date('2030-12-31'),
        allocations: {
          stocks: 50,
          bonds: 50,
          cash: 0,
        },
        status: 'ongoing',
      },
      {
        userId: user.id,
        name: 'Mua Xe',
        targetAmount: 200000000.00,
        currentAmount: 112646704.87,
        deadline: new Date('2026-06-30'),
        allocations: {
          stocks: 30,
          bonds: 10,
          cash: 60,
        },
        status: 'ongoing',
      },
      {
        userId: user.id,
        name: 'Nghỉ Hưu',
        targetAmount: 2000000000.00,
        currentAmount: 221494347.82,
        deadline: new Date('2045-12-31'),
        allocations: {
          stocks: 70,
          bonds: 20,
          cash: 10,
        },
        status: 'ongoing',
      },
    ],
  });

  console.log('✅ Created goals');

  // Create benchmark data (VN-Index)
  const vnindexData = [];
  const startDate = new Date('2025-01-01');
  const endDate = new Date('2025-12-16');
  let vnindexValue = 1100;
  
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    
    const change = (Math.random() - 0.48) * 15;
    vnindexValue = vnindexValue + change;
    
    vnindexData.push({
      symbol: 'VNINDEX',
      name: 'VN-Index',
      date: new Date(d),
      value: Number(vnindexValue.toFixed(2)),
      change: Number(change.toFixed(2)),
    });
  }

  await prisma.benchmark.createMany({
    data: vnindexData,
  });

  console.log('✅ Created benchmark data');

  console.log('');
  console.log('🎉 Seed completed successfully!');
  console.log('');
  console.log('📝 Demo credentials:');
  console.log('   Email: demo@ccq-investment.com');
  console.log('   Password: demo123456');
  console.log('');
  console.log('💰 Mock portfolio summary:');
  console.log('   Total value: ~₫1.1 billion');
  console.log('   4 funds: VESAF, DCDS, TCBF, VNDBF');
  console.log('   2 accounts: VCBS, SSI');
  console.log('   3 goals: Mua Nhà, Mua Xe, Nghỉ Hưu');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
