import Link from 'next/link';
import { ArrowRight, TrendingUp, Target, PieChart, Database } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold font-mono">CCQ Investment</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm hover:text-emerald-600 transition">Tính năng</Link>
            <Link href="#pricing" className="text-sm hover:text-emerald-600 transition">Bảng giá</Link>
            <Link href="#about" className="text-sm hover:text-emerald-600 transition">Về chúng tôi</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link 
              href="/login" 
              className="text-sm hover:text-emerald-600 transition"
            >
              Đăng nhập
            </Link>
            <Link 
              href="/register" 
              className="text-sm bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
            >
              Đăng ký ngay
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
            Quản Lý Đầu Tư<br />Chứng Chỉ Quỹ Thông Minh
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Nền tảng toàn diện để theo dõi, phân tích và tối ưu hóa 
            danh mục đầu tư chứng chỉ quỹ tại Việt Nam
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/demo" 
              className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition flex items-center gap-2 group"
            >
              Dùng thử miễn phí
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
            <Link 
              href="#demo-video" 
              className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition"
            >
              Xem Demo
            </Link>
          </div>
          
          {/* Demo Credentials */}
          <div className="mt-12 inline-block bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-left">
            <p className="text-sm font-semibold text-yellow-900 mb-2">🎯 Tài khoản Demo:</p>
            <div className="font-mono text-sm text-yellow-800">
              <p>Email: <span className="font-bold">demo@ccq-investment.com</span></p>
              <p>Password: <span className="font-bold">demo123456</span></p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-20">
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-600 font-mono">₫1.1B+</div>
            <div className="text-sm text-gray-600 mt-2">Tổng giá trị quản lý</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-600 font-mono">50+</div>
            <div className="text-sm text-gray-600 mt-2">Quỹ được hỗ trợ</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-600 font-mono">+34%</div>
            <div className="text-sm text-gray-600 mt-2">Lợi nhuận trung bình</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-600 font-mono">24/7</div>
            <div className="text-sm text-gray-600 mt-2">Theo dõi realtime</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Tính Năng Nổi Bật</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-emerald-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <PieChart className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Quản Lý Danh Mục</h3>
              <p className="text-gray-600">
                Theo dõi chi tiết từng lô CCQ, tự động tính toán lợi nhuận, 
                phí giao dịch và cổ tức nhận được.
              </p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-emerald-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Mục Tiêu Tài Chính</h3>
              <p className="text-gray-600">
                Đặt mục tiêu đầu tư (mua nhà, mua xe, nghỉ hưu) và 
                nhận gợi ý phân bổ tối ưu.
              </p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-emerald-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Tích Hợp Fmarket</h3>
              <p className="text-gray-600">
                Đồng bộ tự động dữ liệu NAV, lịch sử giá từ Fmarket.vn 
                và các nguồn uy tín khác.
              </p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-emerald-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Phân Tích Hiệu Suất</h3>
              <p className="text-gray-600">
                So sánh với VN-Index, phân tích theo ngành, 
                xem biểu đồ lợi nhuận theo thời gian.
              </p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-emerald-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Import/Export</h3>
              <p className="text-gray-600">
                Nhập dữ liệu từ Excel/CSV, xuất báo cáo PDF 
                cho khai thuế và lưu trữ.
              </p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-emerald-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Cảnh Báo Thông Minh</h3>
              <p className="text-gray-600">
                Nhận thông báo khi NAV thay đổi, mục tiêu đạt được, 
                hoặc có cổ tức mới.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Sẵn Sàng Bắt Đầu?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Tham gia cùng hàng nghìn nhà đầu tư thông minh đang sử dụng CCQ Investment
          </p>
          <Link 
            href="/register" 
            className="inline-flex items-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition group"
          >
            Đăng ký miễn phí
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-bold">CCQ Investment</span>
              </div>
              <p className="text-sm">
                Nền tảng quản lý đầu tư chứng chỉ quỹ hàng đầu Việt Nam
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Sản phẩm</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-emerald-400">Tính năng</Link></li>
                <li><Link href="#" className="hover:text-emerald-400">Bảng giá</Link></li>
                <li><Link href="#" className="hover:text-emerald-400">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Công ty</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-emerald-400">Về chúng tôi</Link></li>
                <li><Link href="#" className="hover:text-emerald-400">Blog</Link></li>
                <li><Link href="#" className="hover:text-emerald-400">Tuyển dụng</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Hỗ trợ</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-emerald-400">Trung tâm trợ giúp</Link></li>
                <li><Link href="#" className="hover:text-emerald-400">Liên hệ</Link></li>
                <li><Link href="#" className="hover:text-emerald-400">Điều khoản</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2026 CCQ Investment. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
