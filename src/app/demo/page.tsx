'use client';

import { formatCurrency, formatPercent } from '@/lib/utils';
import { TrendingUp, TrendingDown, Wallet, Target, PieChart as PieChartIcon, LineChart as LineChartIcon } from 'lucide-react';
import Link from 'next/link';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';

// Mock data - used when database is not available
const mockUser = {
  id: '1',
  email: 'demo@ccq-investment.com',
  name: 'Nguyễn Văn Demo',
  lots: [
    {
      id: '1',
      userId: '1',
      fundId: '1',
      accountId: '1',
      quantity: 3931.14,
      purchasePrice: 428500,
      purchaseDate: new Date('2025-01-01'),
      purchaseFee: 40,
      remainingQty: 3931.14,
      costBasis: 112037490,
      status: 'active',
      fund: {
        id: '1',
        symbol: 'VESAF',
        name: 'QUỸ ĐẦU TƯ CỔ PHIẾU TIẾP CẬN THỊ TRƯỜNG VINACAPITAL',
        fundType: 'OPEN_END',
        providerName: 'VinaCapital',
        currentNav: 433090.60,
        previousNav: 434118.67,
        navDate: new Date('2025-12-16'),
        category: 'Cổ Phiếu',
        sector: 'Financial Services',
      },
      account: {
        id: '1',
        userId: '1',
        brokerName: 'VCBS',
        accountNumber: '001C123456',
        accountName: 'Quỹ Cổ Phiếu',
      },
    },
    {
      id: '2',
      userId: '1',
      fundId: '2',
      accountId: '1',
      quantity: 935.41,
      purchasePrice: 89956,
      purchaseDate: new Date('2025-08-01'),
      purchaseFee: 330,
      remainingQty: 935.41,
      costBasis: 84145741.96,
      status: 'active',
      fund: {
        id: '2',
        symbol: 'DCDS',
        name: 'QUỸ ĐẦU TƯ CHỨNG KHOÁN NĂNG ĐỘNG DC',
        fundType: 'CLOSED_END',
        providerName: 'Dragon Capital',
        currentNav: 106117.30,
        previousNav: 106868.72,
        navDate: new Date('2025-12-10'),
        category: 'Cổ Phiếu',
        sector: 'Technology',
      },
      account: {
        id: '1',
        userId: '1',
        brokerName: 'VCBS',
        accountNumber: '001C123456',
        accountName: 'Quỹ Cổ Phiếu',
      },
    },
    {
      id: '3',
      userId: '1',
      fundId: '3',
      accountId: '2',
      quantity: 10000,
      purchasePrice: 45000,
      purchaseDate: new Date('2025-03-15'),
      purchaseFee: 200,
      remainingQty: 10000,
      costBasis: 450000200,
      status: 'active',
      fund: {
        id: '3',
        symbol: 'TCBF',
        name: 'QUỸ ĐẦU TƯ CỔ PHIẾU TCB',
        fundType: 'CLOSED_END',
        providerName: 'Techcombank',
        currentNav: 49160.09,
        previousNav: 49000,
        navDate: new Date('2025-12-15'),
        category: 'Cổ Phiếu',
        sector: 'Financial Services',
      },
      account: {
        id: '2',
        userId: '1',
        brokerName: 'SSI',
        accountNumber: '002D789012',
        accountName: 'Quỹ Trái Phiếu',
      },
    },
    {
      id: '4',
      userId: '1',
      fundId: '4',
      accountId: '2',
      quantity: 19000,
      purchasePrice: 12300,
      purchaseDate: new Date('2025-02-10'),
      purchaseFee: 150,
      remainingQty: 19000,
      costBasis: 233700150,
      status: 'active',
      fund: {
        id: '4',
        symbol: 'VNDBF',
        name: 'QUỸ ĐẦU TƯ TRÁI PHIẾU VIỆT NAM',
        fundType: 'OPEN_END',
        providerName: 'VNDIRECT',
        currentNav: 12500,
        previousNav: 12480,
        navDate: new Date('2025-12-16'),
        category: 'Trái Phiếu',
        sector: 'Fixed Income',
      },
      account: {
        id: '2',
        userId: '1',
        brokerName: 'SSI',
        accountNumber: '002D789012',
        accountName: 'Quỹ Trái Phiếu',
      },
    },
  ],
  goals: [
    {
      id: '1',
      userId: '1',
      name: 'Mua Nhà',
      targetAmount: 5000000000,
      currentAmount: 465221543.15,
      deadline: new Date('2030-12-31'),
      allocations: { stocks: 50, bonds: 50, cash: 0 },
      status: 'ongoing',
    },
    {
      id: '2',
      userId: '1',
      name: 'Mua Xe',
      targetAmount: 200000000,
      currentAmount: 112646704.87,
      deadline: new Date('2026-06-30'),
      allocations: { stocks: 30, bonds: 10, cash: 60 },
      status: 'ongoing',
    },
    {
      id: '3',
      userId: '1',
      name: 'Nghỉ Hưu',
      targetAmount: 2000000000,
      currentAmount: 221494347.82,
      deadline: new Date('2045-12-31'),
      allocations: { stocks: 70, bonds: 20, cash: 10 },
      status: 'ongoing',
    },
  ],
  transactions: [
    {
      id: '1',
      userId: '1',
      lotId: '1',
      accountId: '1',
      type: 'BUY',
      fundSymbol: 'VESAF',
      quantity: 3931.14,
      price: 428500,
      amount: 1684383490,
      fee: 40,
      transactionDate: new Date('2025-01-01'),
      settlementDate: new Date('2025-01-03'),
      referenceNo: null,
      notes: null,
      source: 'manual',
      createdAt: new Date('2025-01-01'),
      updatedAt: new Date('2025-01-01'),
    },
    {
      id: '2',
      userId: '1',
      lotId: '2',
      accountId: '1',
      type: 'BUY',
      fundSymbol: 'DCDS',
      quantity: 935.41,
      price: 89956,
      amount: 84145741.96,
      fee: 330,
      transactionDate: new Date('2025-08-01'),
      settlementDate: new Date('2025-08-03'),
      referenceNo: null,
      notes: null,
      source: 'manual',
      createdAt: new Date('2025-08-01'),
      updatedAt: new Date('2025-08-01'),
    },
    {
      id: '3',
      userId: '1',
      lotId: null,
      accountId: '2',
      type: 'DIVIDEND',
      fundSymbol: 'TCBF',
      quantity: 10000,
      price: 4916,
      amount: 49160090,
      fee: 0,
      transactionDate: new Date('2025-06-30'),
      settlementDate: null,
      referenceNo: null,
      notes: 'Cổ tức định kỳ Q2/2025',
      source: 'manual',
      createdAt: new Date('2025-06-30'),
      updatedAt: new Date('2025-06-30'),
    },
    {
      id: '4',
      userId: '1',
      lotId: null,
      accountId: '1',
      type: 'DIVIDEND',
      fundSymbol: 'VESAF',
      quantity: 3931.14,
      price: 1114,
      amount: 4380090,
      fee: 0,
      transactionDate: new Date('2025-09-30'),
      settlementDate: null,
      referenceNo: null,
      notes: 'Cổ tức định kỳ Q3/2025',
      source: 'manual',
      createdAt: new Date('2025-09-30'),
      updatedAt: new Date('2025-09-30'),
    },
    {
      id: '5',
      userId: '1',
      lotId: '3',
      accountId: '2',
      type: 'BUY',
      fundSymbol: 'TCBF',
      quantity: 10000,
      price: 45000,
      amount: 450000000,
      fee: 200,
      transactionDate: new Date('2025-03-15'),
      settlementDate: new Date('2025-03-17'),
      referenceNo: null,
      notes: null,
      source: 'manual',
      createdAt: new Date('2025-03-15'),
      updatedAt: new Date('2025-03-15'),
    },
  ],
};

export default function DemoPage() {
  const [user, setUser] = useState(mockUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        // Try to fetch from database
        const prismaModule = await import('@/lib/prisma');
        const prisma = prismaModule.default;
        const dbUser = await prisma.user.findUnique({
          where: { email: 'demo@ccq-investment.com' },
          include: {
            lots: {
              include: {
                fund: true,
                account: true,
              },
            },
            goals: true,
            transactions: {
              orderBy: { transactionDate: 'desc' },
              take: 5,
            },
          },
        });
        if (dbUser) {
          // Normalize Prisma decimals/nullables to the UI-friendly shape
          const normalizedLots = dbUser.lots.map((lot) => ({
            ...lot,
            quantity: Number(lot.quantity),
            purchasePrice: Number(lot.purchasePrice),
            purchaseFee: Number(lot.purchaseFee),
            remainingQty: Number(lot.remainingQty),
            costBasis: Number(lot.costBasis),
            fund: {
              ...lot.fund,
              currentNav: Number(lot.fund.currentNav),
              previousNav: Number(lot.fund.previousNav),
            },
          }));

          const normalizedGoals = dbUser.goals.map((goal) => ({
            ...goal,
            targetAmount: Number(goal.targetAmount),
            currentAmount: Number(goal.currentAmount),
            deadline: goal.deadline ?? new Date(),
            allocations: (goal.allocations as any) ?? { stocks: 0, bonds: 0, cash: 0 },
          }));

          const normalizedTxs = dbUser.transactions.map((tx) => ({
            ...tx,
            quantity: Number(tx.quantity),
            price: Number(tx.price),
            amount: Number(tx.amount),
            fee: Number(tx.fee),
            settlementDate: tx.settlementDate ?? tx.transactionDate,
          }));

          setUser({
            ...mockUser,
            ...dbUser,
            name: dbUser.name ?? 'Người dùng',
            lots: normalizedLots as typeof mockUser.lots,
            goals: normalizedGoals as typeof mockUser.goals,
            transactions: normalizedTxs as typeof mockUser.transactions,
          });
        }
      } catch (error) {
        // Database not available - use mock data
        console.log('ℹ️ Using mock data (database not available)');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  // Calculate portfolio summary
  const totalValue = user.lots.reduce((sum, lot) => {
    return sum + Number(lot.remainingQty) * Number(lot.fund.currentNav);
  }, 0);

  const totalCost = user.lots.reduce((sum, lot) => {
    return sum + Number(lot.costBasis);
  }, 0);

  const totalGain = totalValue - totalCost;
  const totalGainPercent = (totalGain / totalCost) * 100;

  // Mock performance data (6 months)
  const performanceData = [
    { month: 'T7/25', value: totalCost * 0.92, date: '2025-07-01' },
    { month: 'T8/25', value: totalCost * 0.95, date: '2025-08-01' },
    { month: 'T9/25', value: totalCost * 0.98, date: '2025-09-01' },
    { month: 'T10/25', value: totalCost * 1.01, date: '2025-10-01' },
    { month: 'T11/25', value: totalCost * 1.04, date: '2025-11-01' },
    { month: 'T12/25', value: totalValue, date: '2025-12-01' },
  ];

  // Asset allocation data
  const assetAllocationData = user.lots.map(lot => ({
    name: lot.fund.symbol,
    value: Number(lot.remainingQty) * Number(lot.fund.currentNav),
    category: lot.fund.category,
  }));

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Portfolio Summary */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-6">Dashboard - Danh Mục Đầu Tư</h1>
          
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
            {/* Total Value */}
            <div className="col-span-2 bg-white rounded-xl p-5 border-2 border-emerald-100 shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-2 text-gray-600 mb-3">
                <Wallet className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium whitespace-nowrap">Tổng Giá Trị</span>
              </div>
              <div className="text-2xl lg:text-3xl font-bold font-sans tracking-tight text-emerald-600 mb-1 break-words leading-tight">
                {formatCurrency(totalValue)}
              </div>
              <div className="text-xs text-gray-500 truncate">Tổng danh mục</div>
            </div>

            {/* Total Gain */}
            <div className="col-span-2 bg-white rounded-xl p-5 border-2 border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-2 text-gray-600 mb-3">
                {totalGain >= 0 ? (
                  <TrendingUp className="w-5 h-5 text-green-600" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-600" />
                )}
                <span className="text-sm font-medium whitespace-nowrap">Lợi Nhuận</span>
              </div>
              <div className={`text-2xl lg:text-3xl font-bold font-sans tracking-tight mb-1 break-words leading-tight ${totalGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(totalGain)}
              </div>
              <div className={`text-sm font-mono ${totalGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPercent(totalGainPercent)}
              </div>
            </div>

            {/* Holdings */}
            <div className="bg-white rounded-xl p-4 border-2 border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <PieChartIcon className="w-4 h-4" />
                <span className="text-xs font-medium whitespace-nowrap">Số Quỹ</span>
              </div>
              <div className="text-2xl font-bold font-mono tracking-tight mb-1">
                {user.lots.length}
              </div>
              <div className="text-xs text-gray-500 truncate">
                {user.lots.filter(l => l.status === 'active').length} nắm giữ
              </div>
            </div>

            {/* Goals */}
            <div className="bg-white rounded-xl p-4 border-2 border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Target className="w-4 h-4" />
                <span className="text-xs font-medium whitespace-nowrap">Mục Tiêu</span>
              </div>
              <div className="text-2xl font-bold font-mono tracking-tight mb-1">
                {user.goals.length}
              </div>
              <div className="text-xs text-gray-500 truncate">
                {user.goals.filter(g => g.status === 'ongoing').length} đang có
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Performance Chart */}
          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <LineChartIcon className="w-5 h-5 text-emerald-600" />
              <h2 className="text-xl font-bold">Hiệu Suất Danh Mục</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  stroke="#6b7280"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  stroke="#6b7280"
                  tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                />
                <Tooltip 
                  formatter={(value: number) => [formatCurrency(value), 'Giá trị']}
                  labelStyle={{ color: '#374151' }}
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '8px 12px'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Giá trị danh mục"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
              <p className="text-sm text-emerald-900">
                <span className="font-semibold">Tăng trưởng 6 tháng:</span>{' '}
                <span className="font-mono font-bold">
                  {formatPercent(((totalValue - performanceData[0].value) / performanceData[0].value) * 100)}
                </span>
              </p>
            </div>
          </div>

          {/* Asset Allocation Chart */}
          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <PieChartIcon className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold">Phân Bổ Tài Sản</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={assetAllocationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {assetAllocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '8px 12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {assetAllocationData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="font-medium">{item.name}</span>
                    <span className="text-gray-500 text-xs">({item.category})</span>
                  </div>
                  <span className="font-mono font-semibold">
                    {((item.value / totalValue) * 100).toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Holdings Table */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm mb-8">
          <div className="p-6 border-b bg-gray-50">
            <h2 className="text-xl font-bold">Danh Mục Nắm Giữ</h2>
            <p className="text-sm text-gray-600 mt-1">Chi tiết các quỹ đang đầu tư</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Quỹ</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Tài Khoản</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Số Lượng</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Giá Mua</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">NAV Hiện Tại</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Giá Trị</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Lãi/Lỗ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {user.lots.map((lot) => {
                  const currentValue = Number(lot.remainingQty) * Number(lot.fund.currentNav);
                  const costBasis = Number(lot.costBasis);
                  const gain = currentValue - costBasis;
                  const gainPercent = (gain / costBasis) * 100;

                  return (
                    <tr key={lot.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-5">
                        <div>
                          <div className="font-bold text-gray-900">{lot.fund.symbol}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{lot.fund.category}</div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="text-sm font-medium text-gray-700">{lot.account.brokerName}</div>
                        <div className="text-xs text-gray-500">{lot.account.accountNumber}</div>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <span className="font-mono text-sm">{Number(lot.remainingQty).toLocaleString('vi-VN', { maximumFractionDigits: 2 })}</span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <span className="font-mono text-sm">{formatCurrency(Number(lot.purchasePrice))}</span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <span className="font-mono text-sm font-medium">{formatCurrency(Number(lot.fund.currentNav))}</span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <span className="font-mono text-sm font-bold">{formatCurrency(currentValue)}</span>
                      </td>
                      <td className={`px-6 py-5 text-right ${gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        <div className="font-mono text-sm font-bold">{formatCurrency(gain)}</div>
                        <div className="font-mono text-xs mt-0.5">{formatPercent(gainPercent)}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Goals */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm mb-8">
          <div className="p-6 border-b bg-gray-50">
            <h2 className="text-xl font-bold">Mục Tiêu Đầu Tư</h2>
            <p className="text-sm text-gray-600 mt-1">Theo dõi tiến độ các mục tiêu tài chính</p>
          </div>
          <div className="p-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {user.goals.map((goal) => {
                const progress = (Number(goal.currentAmount) / Number(goal.targetAmount)) * 100;
                const isOnTrack = progress >= 10; // Simple logic

                return (
                  <div key={goal.id} className="border-2 border-gray-100 rounded-lg p-5 hover:border-emerald-200 transition">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-bold text-gray-900">{goal.name}</h3>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${isOnTrack ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {isOnTrack ? 'Đúng hướng' : 'Cần cố gắng'}
                      </span>
                    </div>
                    <div className="mb-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Hiện tại</span>
                        <span className="font-mono font-semibold text-emerald-600">{formatCurrency(Number(goal.currentAmount))}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Mục tiêu</span>
                        <span className="font-mono font-semibold text-gray-900">{formatCurrency(Number(goal.targetAmount))}</span>
                      </div>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-xs mb-2">
                        <span className="font-mono font-semibold text-gray-900">{progress.toFixed(1)}%</span>
                        <span className="text-gray-500 uppercase tracking-wide">{goal.status}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className={`h-2.5 rounded-full transition-all ${isOnTrack ? 'bg-green-500' : 'bg-yellow-500'}`}
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm">
          <div className="p-6 border-b bg-gray-50">
            <h2 className="text-xl font-bold">Giao Dịch Gần Đây</h2>
            <p className="text-sm text-gray-600 mt-1">Lịch sử giao dịch mới nhất</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Ngày</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Loại</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Quỹ</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Số Lượng</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Giá</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Thành Tiền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {user.transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900">{new Date(tx.transactionDate).toLocaleDateString('vi-VN')}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                        tx.type === 'BUY' ? 'bg-blue-100 text-blue-700' :
                        tx.type === 'SELL' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-gray-900">{tx.fundSymbol}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-sm">{Number(tx.quantity).toLocaleString('vi-VN', { maximumFractionDigits: 2 })}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-sm">{formatCurrency(Number(tx.price))}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-sm font-bold">{formatCurrency(Number(tx.amount))}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* API Test Button */}
        <div className="mt-8 p-6 bg-emerald-50 border border-emerald-200 rounded-xl">
          <h3 className="font-bold mb-2">🔌 Test Fmarket API Integration</h3>
          <p className="text-sm text-gray-600 mb-4">
            API endpoints sẵn sàng. Hiện tại đang dùng Mock API (chưa có FMARKET_API_KEY).
          </p>
          <div className="flex gap-3">
            <a 
              href="/api/fmarket/funds" 
              target="_blank"
              className="text-sm bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
            >
              GET /api/fmarket/funds
            </a>
            <a 
              href="/api/fmarket/funds?symbol=VESAF" 
              target="_blank"
              className="text-sm bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
            >
              GET /api/fmarket/funds?symbol=VESAF
            </a>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
