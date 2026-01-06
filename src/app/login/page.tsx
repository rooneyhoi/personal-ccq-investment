'use client';

import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    console.log('🔐 Login attempt:', { email, password });

    // Mock authentication - in production, this would call an API
    if (email === 'demo@ccq-investment.com' && password === 'demo123456') {
      console.log('✅ Login successful!');
      // Redirect to demo dashboard
      setTimeout(() => {
        router.push('/demo');
      }, 500);
    } else {
      console.log('❌ Invalid credentials');
      setError('Invalid email or password. Use demo@ccq-investment.com / demo123456');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex flex-col">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold font-mono">CCQ Investment</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/register" className="text-sm hover:text-emerald-600 transition">
              Đăng ký
            </Link>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl border-2 border-gray-100 p-8 shadow-sm">
            <h1 className="text-3xl font-bold mb-2">Đăng Nhập</h1>
            <p className="text-gray-600 mb-8">Đăng nhập để quản lý danh mục đầu tư của bạn</p>

            {/* Demo Credentials Alert */}
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900 mb-2">
                <strong>🎯 Tài khoản demo:</strong>
              </p>
              <div className="font-mono text-sm text-blue-800 space-y-1">
                <p>Email: demo@ccq-investment.com</p>
                <p>Password: demo123456</p>
              </div>
              <p className="text-xs text-blue-700 mt-2">
                Hoặc{' '}
                <Link href="/demo" className="font-semibold hover:underline">
                  xem demo ngay
                </Link>
              </p>
            </div>

            {/* Login Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Error Message */}
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="demo@ccq-investment.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  placeholder="Nhập mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                  required
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 focus:ring-emerald-500"
                  />
                  <span className="text-gray-700">Ghi nhớ tôi</span>
                </label>
                <Link href="#" className="text-emerald-600 hover:underline">
                  Quên mật khẩu?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 text-white py-2 rounded-lg font-semibold hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Đang đăng nhập...' : 'Đăng Nhập'}
              </button>
            </form>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Chưa có tài khoản?{' '}
                <Link href="/register" className="text-emerald-600 font-semibold hover:underline">
                  Đăng ký ngay
                </Link>
              </p>
            </div>

            {/* Social Login (Coming Soon) */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center mb-4">Hoặc đăng nhập bằng</p>
              <div className="flex gap-3">
                <button
                  disabled
                  className="flex-1 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Google
                </button>
                <button
                  disabled
                  className="flex-1 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Facebook
                </button>
              </div>
              <p className="text-xs text-gray-500 text-center mt-2">Coming soon</p>
            </div>
          </div>

          {/* Footer Text */}
          <p className="text-center text-sm text-gray-500 mt-8">
            © 2026 CCQ Investment. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
