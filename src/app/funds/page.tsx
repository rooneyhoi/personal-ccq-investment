'use client';

import { Search, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { formatCurrency, formatPercent } from '@/lib/utils';
import Sidebar from '@/components/Sidebar';

// Mock fund data
const mockFunds = [
  {
    id: 1,
    symbol: 'VESAF',
    name: 'Quỹ Đầu Tư Cổ Phiếu VESAF',
    category: 'Equity',
    nav: 21345.67,
    navChange: 2.34,
    navChangePercent: 0.0123,
    volume1M: 125000000,
    aum: 1250000000000,
    inceptionDate: '2015-01-15',
    ytdReturn: 12.45,
    oneYearReturn: 18.23,
    threeYearReturn: 45.67,
    sharpeRatio: 1.25,
    riskLevel: 'High',
    minInvestment: 1000000,
    managementFee: 0.015,
    description: 'Quỹ đầu tư chủ yếu vào cổ phiếu các công ty niêm yết trên HOSE và HNX',
    manager: 'Dragon Capital',
  },
  {
    id: 2,
    symbol: 'DCDS',
    name: 'Quỹ Đầu Tư Trái Phiếu DCDS',
    category: 'Bond',
    nav: 12567.89,
    navChange: -15.23,
    navChangePercent: -0.0012,
    volume1M: 85000000,
    aum: 850000000000,
    inceptionDate: '2016-06-20',
    ytdReturn: 6.78,
    oneYearReturn: 7.89,
    threeYearReturn: 22.34,
    sharpeRatio: 0.95,
    riskLevel: 'Medium',
    minInvestment: 500000,
    managementFee: 0.0075,
    description: 'Quỹ đầu tư vào trái phiếu chính phủ và doanh nghiệp có xếp hạng tín nhiệm cao',
    manager: 'Dragon Capital',
  },
  {
    id: 3,
    symbol: 'TCBF',
    name: 'Quỹ Đầu Tư Cân Bằng TCB',
    category: 'Balanced',
    nav: 18234.56,
    navChange: 45.12,
    navChangePercent: 0.0025,
    volume1M: 95000000,
    aum: 950000000000,
    inceptionDate: '2017-03-10',
    ytdReturn: 9.87,
    oneYearReturn: 12.34,
    threeYearReturn: 32.45,
    sharpeRatio: 1.05,
    riskLevel: 'Medium',
    minInvestment: 1000000,
    managementFee: 0.0125,
    description: 'Quỹ đầu tư cân bằng giữa cổ phiếu và trái phiếu để tối ưu hóa lợi nhuận và rủi ro',
    manager: 'Techcombank Fund Management',
  },
  {
    id: 4,
    symbol: 'VNDBF',
    name: 'Quỹ Đầu Tư Trái Phiếu VND',
    category: 'Bond',
    nav: 11234.78,
    navChange: 5.67,
    navChangePercent: 0.0005,
    volume1M: 65000000,
    aum: 650000000000,
    inceptionDate: '2018-09-01',
    ytdReturn: 5.45,
    oneYearReturn: 6.23,
    threeYearReturn: 18.90,
    sharpeRatio: 0.85,
    riskLevel: 'Low',
    minInvestment: 500000,
    managementFee: 0.005,
    description: 'Quỹ đầu tư vào trái phiếu chính phủ và công cụ nợ ngắn hạn có độ an toàn cao',
    manager: 'VinaCapital',
  },
  {
    id: 5,
    symbol: 'VFMVN30',
    name: 'Quỹ VN30 VFM',
    category: 'Index',
    nav: 25678.90,
    navChange: 123.45,
    navChangePercent: 0.0048,
    volume1M: 145000000,
    aum: 1450000000000,
    inceptionDate: '2019-01-20',
    ytdReturn: 14.56,
    oneYearReturn: 20.12,
    threeYearReturn: 48.23,
    sharpeRatio: 1.35,
    riskLevel: 'High',
    minInvestment: 1000000,
    managementFee: 0.008,
    description: 'Quỹ chỉ số theo dõi VN30, đầu tư vào 30 cổ phiếu có vốn hóa và thanh khoản lớn nhất',
    manager: 'VFM Fund Management',
  },
  {
    id: 6,
    symbol: 'MBVF',
    name: 'Quỹ Đầu Tư Cổ Phiếu MB',
    category: 'Equity',
    nav: 19876.54,
    navChange: 87.65,
    navChangePercent: 0.0044,
    volume1M: 105000000,
    aum: 1050000000000,
    inceptionDate: '2016-11-15',
    ytdReturn: 11.23,
    oneYearReturn: 16.78,
    threeYearReturn: 42.34,
    sharpeRatio: 1.15,
    riskLevel: 'High',
    minInvestment: 1000000,
    managementFee: 0.0125,
    description: 'Quỹ đầu tư vào cổ phiếu các doanh nghiệp tăng trưởng cao tại Việt Nam',
    manager: 'MB Capital',
  },
];

export default function FundsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRisk, setSelectedRisk] = useState('All');
  const [funds, setFunds] = useState(mockFunds);
  const [selectedFund, setSelectedFund] = useState<any>(null);

  const categories = ['All', 'Equity', 'Bond', 'Balanced', 'Index'];
  const riskLevels = ['All', 'Low', 'Medium', 'High'];

  const filteredFunds = funds.filter((fund) => {
    const matchesSearch =
      fund.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fund.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || fund.category === selectedCategory;
    const matchesRisk = selectedRisk === 'All' || fund.riskLevel === selectedRisk;
    return matchesSearch && matchesCategory && matchesRisk;
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Fund Discovery</h1>
            <p className="text-gray-600">Explore and compare investment funds available in Vietnam</p>
          </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search funds by symbol or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Risk Filter */}
            <div>
              <select
                value={selectedRisk}
                onChange={(e) => setSelectedRisk(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              >
                {riskLevels.map((risk) => (
                  <option key={risk} value={risk}>
                    {risk === 'All' ? 'All Risk Levels' : `${risk} Risk`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <p className="text-sm text-gray-600">
              Found <span className="font-semibold text-emerald-600">{filteredFunds.length}</span> funds
            </p>
          </div>
        </div>

        {/* Funds Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFunds.map((fund) => (
            <div
              key={fund.id}
              className="bg-white rounded-xl border-2 border-gray-100 shadow-sm hover:shadow-lg hover:border-emerald-200 transition p-6 cursor-pointer"
              onClick={() => setSelectedFund(fund)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-emerald-600">{fund.symbol}</h3>
                  <p className="text-sm text-gray-600 mt-1">{fund.name}</p>
                </div>
                <button className="text-gray-400 hover:text-yellow-500 transition">
                  <Star className="w-5 h-5" />
                </button>
              </div>

              {/* NAV */}
              <div className="mb-4">
                <div className="text-2xl font-bold font-sans">{formatCurrency(fund.nav)}</div>
                <div className={`text-sm font-medium ${fund.navChangePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {fund.navChangePercent >= 0 ? '+' : ''}{formatCurrency(fund.navChange)} ({formatPercent(fund.navChangePercent)})
                </div>
              </div>

              {/* Badges */}
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                  {fund.category}
                </span>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded ${
                    fund.riskLevel === 'High'
                      ? 'bg-red-100 text-red-700'
                      : fund.riskLevel === 'Medium'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {fund.riskLevel} Risk
                </span>
              </div>

              {/* Performance */}
              <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b">
                <div>
                  <div className="text-xs text-gray-600">YTD</div>
                  <div className="font-semibold text-green-600">{formatPercent(fund.ytdReturn / 100)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">1Y</div>
                  <div className="font-semibold text-green-600">{formatPercent(fund.oneYearReturn / 100)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">3Y</div>
                  <div className="font-semibold text-green-600">{formatPercent(fund.threeYearReturn / 100)}</div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Min: {formatCurrency(fund.minInvestment)}
                </div>
                <button className="text-emerald-600 hover:text-emerald-700 flex items-center gap-1 text-sm font-medium">
                  Details <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Fund Details Modal */}
        {selectedFund && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedFund(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b sticky top-0 bg-white">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-600 mb-1">{selectedFund.symbol}</h2>
                    <p className="text-gray-600">{selectedFund.name}</p>
                  </div>
                  <button
                    onClick={() => setSelectedFund(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Current NAV */}
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Current NAV</h3>
                  <div className="text-3xl font-bold font-sans">{formatCurrency(selectedFund.nav)}</div>
                  <div className={`text-sm font-medium ${selectedFund.navChangePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {selectedFund.navChangePercent >= 0 ? '+' : ''}{formatCurrency(selectedFund.navChange)} ({formatPercent(selectedFund.navChangePercent)}) today
                  </div>
                </div>

                {/* Performance */}
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-3">Performance</h3>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">YTD</div>
                      <div className="font-bold text-green-600">{formatPercent(selectedFund.ytdReturn / 100)}</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">1 Year</div>
                      <div className="font-bold text-green-600">{formatPercent(selectedFund.oneYearReturn / 100)}</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">3 Years</div>
                      <div className="font-bold text-green-600">{formatPercent(selectedFund.threeYearReturn / 100)}</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-xs text-gray-600 mb-1">Sharpe</div>
                      <div className="font-bold">{selectedFund.sharpeRatio}</div>
                    </div>
                  </div>
                </div>

                {/* Fund Info */}
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-3">Fund Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">Category</span>
                      <span className="font-medium">{selectedFund.category}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">Risk Level</span>
                      <span className="font-medium">{selectedFund.riskLevel}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">Manager</span>
                      <span className="font-medium">{selectedFund.manager}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">AUM</span>
                      <span className="font-medium font-mono">{formatCurrency(selectedFund.aum)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">Min Investment</span>
                      <span className="font-medium font-mono">{formatCurrency(selectedFund.minInvestment)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">Management Fee</span>
                      <span className="font-medium">{formatPercent(selectedFund.managementFee)}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-600">Inception Date</span>
                      <span className="font-medium">{new Date(selectedFund.inceptionDate).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Description</h3>
                  <p className="text-gray-700">{selectedFund.description}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Link
                    href="/portfolio/add"
                    className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition text-center font-medium"
                  >
                    Add to Portfolio
                  </Link>
                  <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                    <Star className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
