'use client';

import { formatCurrency } from '@/lib/utils';
import { ArrowUpDown, Download, Filter, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function TransactionsPage() {
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock transactions data (extended from demo)
  const allTransactions = [
    {
      id: '1',
      userId: '1',
      type: 'BUY',
      fundSymbol: 'VESAF',
      quantity: 3931.14,
      price: 428500,
      amount: 112037490,
      fee: 40,
      transactionDate: new Date('2025-01-01'),
      settlementDate: new Date('2025-01-03'),
      account: 'VCBS',
      notes: null,
    },
    {
      id: '2',
      userId: '1',
      type: 'BUY',
      fundSymbol: 'DCDS',
      quantity: 935.41,
      price: 89956,
      amount: 84145741.96,
      fee: 330,
      transactionDate: new Date('2025-08-01'),
      settlementDate: new Date('2025-08-03'),
      account: 'VCBS',
      notes: null,
    },
    {
      id: '3',
      userId: '1',
      type: 'DIVIDEND',
      fundSymbol: 'TCBF',
      quantity: 10000,
      price: 4916,
      amount: 49160090,
      fee: 0,
      transactionDate: new Date('2025-06-30'),
      settlementDate: null,
      account: 'SSI',
      notes: 'Cổ tức định kỳ Q2/2025',
    },
    {
      id: '4',
      userId: '1',
      type: 'DIVIDEND',
      fundSymbol: 'VESAF',
      quantity: 3931.14,
      price: 1114,
      amount: 4380090,
      fee: 0,
      transactionDate: new Date('2025-09-30'),
      settlementDate: null,
      account: 'VCBS',
      notes: 'Cổ tức định kỳ Q3/2025',
    },
    {
      id: '5',
      userId: '1',
      type: 'BUY',
      fundSymbol: 'TCBF',
      quantity: 10000,
      price: 45000,
      amount: 450000000,
      fee: 200,
      transactionDate: new Date('2025-03-15'),
      settlementDate: new Date('2025-03-17'),
      account: 'SSI',
      notes: null,
    },
    {
      id: '6',
      userId: '1',
      type: 'SELL',
      fundSymbol: 'VNDBF',
      quantity: 5000,
      price: 23500,
      amount: 117500000,
      fee: 150,
      transactionDate: new Date('2025-05-20'),
      settlementDate: new Date('2025-05-22'),
      account: 'SSI',
      notes: 'Rút vốn một phần',
    },
  ];

  // Filter transactions
  const filteredTransactions = allTransactions
    .filter(tx => filterType === 'all' || tx.type === filterType)
    .filter(tx => 
      searchTerm === '' || 
      tx.fundSymbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.account.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => b.transactionDate.getTime() - a.transactionDate.getTime());

  const stats = {
    total: allTransactions.length,
    buy: allTransactions.filter(tx => tx.type === 'BUY').length,
    sell: allTransactions.filter(tx => tx.type === 'SELL').length,
    dividend: allTransactions.filter(tx => tx.type === 'DIVIDEND').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/demo" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
              <ArrowUpDown className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold font-mono">CCQ Investment</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/demo" className="text-sm text-gray-600 hover:text-emerald-600 transition">
              Dashboard
            </Link>
            <Link href="/" className="text-sm text-emerald-600 hover:text-emerald-700">
              Trang chủ
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Transactions</h1>
          <p className="text-gray-600">Complete history of all your investment transactions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-5">
            <div className="text-sm text-gray-600 mb-1">Total Transactions</div>
            <div className="text-3xl font-bold font-mono">{stats.total}</div>
          </div>
          <div className="bg-white rounded-xl border-2 border-blue-100 shadow-sm p-5">
            <div className="text-sm text-gray-600 mb-1">Buy Orders</div>
            <div className="text-3xl font-bold font-mono text-blue-600">{stats.buy}</div>
          </div>
          <div className="bg-white rounded-xl border-2 border-orange-100 shadow-sm p-5">
            <div className="text-sm text-gray-600 mb-1">Sell Orders</div>
            <div className="text-3xl font-bold font-mono text-orange-600">{stats.sell}</div>
          </div>
          <div className="bg-white rounded-xl border-2 border-green-100 shadow-sm p-5">
            <div className="text-sm text-gray-600 mb-1">Dividends</div>
            <div className="text-3xl font-bold font-mono text-green-600">{stats.dividend}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            {/* Search */}
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by fund or account..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              >
                <option value="all">All Types</option>
                <option value="BUY">Buy</option>
                <option value="SELL">Sell</option>
                <option value="DIVIDEND">Dividend</option>
              </select>
            </div>

            {/* Export */}
            <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition">
              <Download className="w-5 h-5" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Fund</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Account</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Quantity</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Fee</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {tx.transactionDate.toLocaleDateString('vi-VN')}
                      </div>
                      {tx.settlementDate && (
                        <div className="text-xs text-gray-500">
                          Settle: {tx.settlementDate.toLocaleDateString('vi-VN')}
                        </div>
                      )}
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
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{tx.account}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-sm">{Number(tx.quantity).toLocaleString('vi-VN', { maximumFractionDigits: 2 })}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-sm">{formatCurrency(tx.price)}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-sm text-red-600">{formatCurrency(tx.fee)}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-sm font-bold">{formatCurrency(tx.amount)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-gray-500">{tx.notes || '-'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTransactions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No transactions found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
