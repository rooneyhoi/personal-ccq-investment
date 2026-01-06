import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'CCQ Investment - Quản Lý Đầu Tư Chứng Chỉ Quỹ',
  description: 'Nền tảng quản lý danh mục đầu tư chứng chỉ quỹ tại Việt Nam',
  keywords: ['đầu tư', 'chứng chỉ quỹ', 'ccq', 'vietnam', 'quỹ mở', 'etf'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
