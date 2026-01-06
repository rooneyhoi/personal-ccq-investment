'use client';

import { PlusCircle, Upload } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddHoldingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fundSymbol: '',
    accountId: '1',
    quantity: '',
    purchasePrice: '',
    purchaseDate: '',
    purchaseFee: '0',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    console.log('📝 Adding new holding:', formData);

    // Mock submission - in production, this would call an API
    setTimeout(() => {
      alert('Holding added successfully!');
      router.push('/demo');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/demo" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
              <PlusCircle className="w-6 h-6 text-white" />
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

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Add New Holding</h1>
          <p className="text-gray-600">Manually add a new fund to your portfolio</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Manual Entry Form */}
          <div className="lg:col-span-2 bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-bold mb-6">Manual Entry</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Fund Symbol */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fund Symbol <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fundSymbol"
                  value={formData.fundSymbol}
                  onChange={handleChange}
                  placeholder="e.g., VESAF, DCDS, TCBF"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none uppercase"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Enter the fund ticker symbol</p>
              </div>

              {/* Account */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account <span className="text-red-500">*</span>
                </label>
                <select
                  name="accountId"
                  value={formData.accountId}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  required
                >
                  <option value="1">VCBS - 001C123456</option>
                  <option value="2">SSI - 002D789012</option>
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="1000"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Number of units purchased</p>
              </div>

              {/* Purchase Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Price (NAV) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="purchasePrice"
                  value={formData.purchasePrice}
                  onChange={handleChange}
                  placeholder="450000"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">NAV per unit at purchase (VND)</p>
              </div>

              {/* Purchase Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              {/* Purchase Fee */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Fee (VND)
                </label>
                <input
                  type="number"
                  name="purchaseFee"
                  value={formData.purchaseFee}
                  onChange={handleChange}
                  placeholder="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">Transaction fee paid (optional)</p>
              </div>

              {/* Summary */}
              {formData.quantity && formData.purchasePrice && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <div className="text-sm text-emerald-900 space-y-1">
                    <div className="flex justify-between">
                      <span>Total Cost:</span>
                      <span className="font-mono font-bold">
                        {(Number(formData.quantity) * Number(formData.purchasePrice) + Number(formData.purchaseFee || 0)).toLocaleString('vi-VN')} ₫
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Cost Basis per Unit:</span>
                      <span className="font-mono">
                        {((Number(formData.quantity) * Number(formData.purchasePrice) + Number(formData.purchaseFee || 0)) / Number(formData.quantity)).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} ₫
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Adding...' : 'Add Holding'}
                </button>
              </div>
            </form>
          </div>

          {/* CSV Import */}
          <div className="bg-white rounded-xl border-2 border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Bulk Import
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Upload a CSV file to import multiple holdings at once
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-emerald-500 transition cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-1">Click to upload CSV</p>
              <p className="text-xs text-gray-400">or drag and drop</p>
            </div>

            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-900 mb-2 font-semibold">CSV Format:</p>
              <code className="text-xs text-blue-800 block">
                symbol,account,quantity,price,date,fee
              </code>
            </div>

            <button className="w-full mt-4 px-4 py-2 text-sm text-emerald-600 border border-emerald-600 rounded-lg hover:bg-emerald-50 transition">
              Download Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
