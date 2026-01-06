'use client';

import { TrendingUp, PieChart, Activity, Download } from 'lucide-react';
import { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatCurrency, formatPercent, formatCurrencyCompact } from '@/lib/utils';
import Sidebar from '@/components/Sidebar';

// Mock data for performance
const performanceData = [
  { month: 'Jan', value: 1000000000, benchmark: 1000000000 },
  { month: 'Feb', value: 1020000000, benchmark: 1015000000 },
  { month: 'Mar', value: 1050000000, benchmark: 1030000000 },
  { month: 'Apr', value: 1040000000, benchmark: 1040000000 },
  { month: 'May', value: 1080000000, benchmark: 1055000000 },
  { month: 'Jun', value: 1100000000, benchmark: 1070000000 },
  { month: 'Jul', value: 1110000000, benchmark: 1080000000 },
  { month: 'Aug', value: 1090000000, benchmark: 1075000000 },
  { month: 'Sep', value: 1120000000, benchmark: 1090000000 },
  { month: 'Oct', value: 1105000000, benchmark: 1085000000 },
  { month: 'Nov', value: 1125000000, benchmark: 1095000000 },
  { month: 'Dec', value: 1137097768, benchmark: 1100000000 },
];

// Monthly returns
const monthlyReturnsData = [
  { month: 'Jan', return: 2.1 },
  { month: 'Feb', return: 2.0 },
  { month: 'Mar', return: 2.9 },
  { month: 'Apr', return: -1.0 },
  { month: 'May', return: 3.8 },
  { month: 'Jun', return: 1.9 },
  { month: 'Jul', return: 0.9 },
  { month: 'Aug', return: -1.8 },
  { month: 'Sep', return: 2.8 },
  { month: 'Oct', return: -1.3 },
  { month: 'Nov', return: 1.8 },
  { month: 'Dec', return: 1.1 },
];

// Sector allocation
const sectorData = [
  { name: 'Banking', value: 320000000, percentage: 28.1 },
  { name: 'Real Estate', value: 250000000, percentage: 22.0 },
  { name: 'Technology', value: 180000000, percentage: 15.8 },
  { name: 'Manufacturing', value: 150000000, percentage: 13.2 },
  { name: 'Retail', value: 120000000, percentage: 10.6 },
  { name: 'Others', value: 117097768, percentage: 10.3 },
];

// Risk metrics over time
const riskData = [
  { month: 'Jan', volatility: 12.5, sharpe: 1.2 },
  { month: 'Feb', volatility: 13.1, sharpe: 1.15 },
  { month: 'Mar', volatility: 14.2, sharpe: 1.25 },
  { month: 'Apr', volatility: 15.8, sharpe: 1.1 },
  { month: 'May', volatility: 14.5, sharpe: 1.3 },
  { month: 'Jun', volatility: 13.9, sharpe: 1.25 },
  { month: 'Jul', volatility: 13.2, sharpe: 1.22 },
  { month: 'Aug', volatility: 14.8, sharpe: 1.18 },
  { month: 'Sep', volatility: 13.5, sharpe: 1.28 },
  { month: 'Oct', volatility: 14.1, sharpe: 1.20 },
  { month: 'Nov', volatility: 13.8, sharpe: 1.24 },
  { month: 'Dec', volatility: 13.3, sharpe: 1.27 },
];

// Dividend history
const dividendData = [
  { month: 'Q1 2024', amount: 8500000 },
  { month: 'Q2 2024', amount: 9200000 },
  { month: 'Q3 2024', amount: 8800000 },
  { month: 'Q4 2024', amount: 9500000 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('1Y');

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Portfolio Analytics</h1>
              <p className="text-gray-600">Detailed performance analysis and insights</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              >
                <option value="1M">1 Month</option>
                <option value="3M">3 Months</option>
                <option value="6M">6 Months</option>
                <option value="1Y">1 Year</option>
                <option value="YTD">Year to Date</option>
                <option value="ALL">All Time</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition">
                <Download className="w-5 h-5" />
              Export Report
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Return</h3>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-green-600">+13.71%</div>
            <div className="text-xs text-gray-500 mt-1">Since inception</div>
          </div>

          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Volatility</h3>
              <Activity className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold">13.3%</div>
            <div className="text-xs text-gray-500 mt-1">Annualized</div>
          </div>

          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Sharpe Ratio</h3>
              <PieChart className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-2xl font-bold">1.27</div>
            <div className="text-xs text-gray-500 mt-1">Risk-adjusted return</div>
          </div>

          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Max Drawdown</h3>
              <Activity className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-2xl font-bold text-red-600">-8.5%</div>
            <div className="text-xs text-gray-500 mt-1">Peak to trough</div>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold mb-6">Portfolio Performance vs Benchmark</h2>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => formatCurrencyCompact(value)} />
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
              <Legend />
              <Area
                type="monotone"
                dataKey="value"
                name="Portfolio"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="benchmark"
                name="Benchmark (VN-Index)"
                stroke="#6b7280"
                fill="#6b7280"
                fillOpacity={0.1}
                strokeWidth={2}
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Returns */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold mb-6">Monthly Returns (%)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyReturnsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar dataKey="return" fill="#10b981" radius={[8, 8, 0, 0]}>
                {monthlyReturnsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.return >= 0 ? '#10b981' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Sector Allocation */}
          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-bold mb-6">Sector Allocation</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RePieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value as number)} />
              </RePieChart>
            </ResponsiveContainer>
            <div className="mt-6 space-y-2">
              {sectorData.map((sector, index) => (
                <div key={sector.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                    <span className="text-sm">{sector.name}</span>
                  </div>
                  <div className="text-sm font-medium font-mono">{formatCurrency(sector.value)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Metrics */}
          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-bold mb-6">Risk Metrics Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={riskData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="volatility"
                  name="Volatility (%)"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="sharpe"
                  name="Sharpe Ratio"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dividend History */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
          <h2 className="text-xl font-bold mb-6">Dividend Income</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dividendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => formatCurrencyCompact(value)} />
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
              <Bar dataKey="amount" name="Dividend" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-emerald-900">Total Dividends (2024)</span>
              <span className="text-xl font-bold text-emerald-600 font-mono">
                {formatCurrency(dividendData.reduce((sum, d) => sum + d.amount, 0))}
              </span>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
