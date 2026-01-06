'use client';

import { formatCurrency } from '@/lib/utils';
import { Target, Plus, MoreVertical, TrendingUp, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function GoalsPage() {
  const [showAddGoal, setShowAddGoal] = useState(false);

  // Mock goals data
  const goals = [
    {
      id: '1',
      name: 'Mua Nhà',
      currentAmount: 465221543.15,
      targetAmount: 5000000000.00,
      status: 'ongoing',
      progress: 9.3,
      isOnTrack: false,
      allocations: {
        stocks: 0,
        emergency: 0,
        stockFunds: 50,
        bondFunds: 50,
        usd: 0,
        savings: 0,
      }
    },
    {
      id: '2',
      name: 'Mua Xe',
      currentAmount: 112646704.87,
      targetAmount: 200000000.00,
      status: 'ongoing',
      progress: 56.3,
      isOnTrack: true,
      allocations: {
        stocks: 30,
        emergency: 10,
        stockFunds: 0,
        bondFunds: 0,
        usd: 0,
        savings: 50,
      }
    },
    {
      id: '3',
      name: 'Nghỉ Hưu',
      currentAmount: 221494347.82,
      targetAmount: 2000000000.00,
      status: 'ongoing',
      progress: 11.1,
      isOnTrack: true,
      allocations: {
        stocks: 70,
        emergency: 90,
        stockFunds: 0,
        bondFunds: 0,
        usd: 0,
        savings: 0,
      }
    },
  ];

  const totalAllocated = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalPortfolio = 1137097768; // From demo data
  const unallocated = totalPortfolio - totalAllocated;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/demo" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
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
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold mb-2">Goals</h1>
              <p className="text-gray-600">Manage your financial goals and track your progress</p>
            </div>
            <button
              onClick={() => setShowAddGoal(true)}
              className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
            >
              <Plus className="w-5 h-5" />
              Add Goal
            </button>
          </div>
        </div>

        {/* Your Goals */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-6">Your Goals</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((goal) => (
              <div key={goal.id} className="bg-white rounded-xl border-2 border-gray-100 shadow-sm hover:shadow-md transition p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${goal.isOnTrack ? 'bg-green-100' : 'bg-yellow-100'}`}>
                      {goal.isOnTrack ? (
                        <TrendingUp className="w-6 h-6 text-green-600" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-yellow-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{goal.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500 capitalize">{goal.status}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${goal.isOnTrack ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {goal.progress.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Current</span>
                    <span className="font-sans font-semibold text-gray-900">{formatCurrency(goal.currentAmount)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Target</span>
                    <span className="font-sans font-semibold text-gray-900">{formatCurrency(goal.targetAmount)}</span>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-2">
                    <span className={`px-2 py-1 rounded-full font-medium ${goal.isOnTrack ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {goal.isOnTrack ? 'On track' : 'Off track'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full transition-all ${goal.isOnTrack ? 'bg-green-500' : 'bg-yellow-500'}`}
                      style={{ width: `${Math.min(goal.progress, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Allocations */}
        <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm">
          <div className="p-6 border-b bg-gray-50">
            <h2 className="text-xl font-bold">Allocations</h2>
            <p className="text-sm text-gray-600 mt-1">Allocate your portfolio across different accounts to achieve your goals</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Account</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Cổ Phiếu</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Dự Phòng</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Quỹ Cổ Phiếu</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Quỹ Trái Phiếu</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">TK USD</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Tiết Kiệm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {/* Unallocated */}
                <tr className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">Unallocated</div>
                      <div className="text-sm text-gray-500">{formatCurrency(unallocated)}</div>
                    </div>
                  </td>
                  {[0, 0, 50, 50, 100, 50].map((percent, idx) => (
                    <td key={idx} className="px-6 py-4 text-center">
                      <div className="space-y-1">
                        <div className={`text-sm font-semibold ${percent > 0 ? 'text-emerald-600' : 'text-gray-400'}`}>
                          {percent}%
                        </div>
                        <div className="text-xs text-gray-500">
                          {percent > 0 ? formatCurrency((unallocated * percent) / 100) : '0.00'}
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Goals */}
                {goals.map((goal) => {
                  const allocations = [
                    goal.allocations.stocks,
                    goal.allocations.emergency,
                    goal.allocations.stockFunds,
                    goal.allocations.bondFunds,
                    goal.allocations.usd,
                    goal.allocations.savings,
                  ];
                  
                  return (
                    <tr key={goal.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-semibold text-gray-900">{goal.name}</div>
                          <div className="text-sm text-gray-500">{formatCurrency(goal.targetAmount)}</div>
                        </div>
                      </td>
                      {allocations.map((percent, idx) => (
                        <td key={idx} className="px-6 py-4 text-center">
                          <div className="space-y-1">
                            <div className={`text-sm font-semibold ${percent > 0 ? 'text-emerald-600' : 'text-gray-400'}`}>
                              {percent}%
                            </div>
                            <div className="text-xs text-gray-500">
                              {percent > 0 ? formatCurrency((goal.currentAmount * percent) / 100) : '0.00'}
                            </div>
                          </div>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Goal Modal */}
        {showAddGoal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold mb-4">Add New Goal</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Goal Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Buy House, Buy Car"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Target Amount</label>
                  <input
                    type="number"
                    placeholder="5000000000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Current Amount (Optional)</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  />
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowAddGoal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                  >
                    Add Goal
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
