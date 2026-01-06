import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency in VND
 */
export function formatCurrency(amount: number | string, showSymbol = true): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  const formatted = new Intl.NumberFormat('vi-VN', {
    style: showSymbol ? 'currency' : 'decimal',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0, // Remove decimal places for cleaner display
  }).format(numAmount);
  
  return formatted;
}

/**
 * Format currency in compact form (for large numbers)
 */
export function formatCurrencyCompact(amount: number | string): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (numAmount >= 1_000_000_000) {
    return `₫${(numAmount / 1_000_000_000).toFixed(2)}B`;
  } else if (numAmount >= 1_000_000) {
    return `₫${(numAmount / 1_000_000).toFixed(2)}M`;
  } else if (numAmount >= 1_000) {
    return `₫${(numAmount / 1_000).toFixed(0)}K`;
  }
  
  return `₫${numAmount.toLocaleString('vi-VN')}`;
}

/**
 * Format percentage
 */
export function formatPercent(value: number | string, decimals = 2): string {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  return `${numValue >= 0 ? '+' : ''}${numValue.toFixed(decimals)}%`;
}

/**
 * Format date in Vietnamese format
 */
export function formatDate(date: Date | string, format: 'short' | 'long' = 'short'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  
  if (format === 'short') {
    return d.toLocaleDateString('vi-VN');
  }
  
  return d.toLocaleDateString('vi-VN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Calculate days held
 */
export function calculateDaysHeld(purchaseDate: Date | string): number {
  const purchase = typeof purchaseDate === 'string' ? new Date(purchaseDate) : purchaseDate;
  const now = new Date();
  const diff = now.getTime() - purchase.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/**
 * Calculate gain/loss
 */
export function calculateGainLoss(currentValue: number, costBasis: number) {
  const gain = currentValue - costBasis;
  const gainPercent = (gain / costBasis) * 100;
  
  return {
    gain,
    gainPercent,
    isPositive: gain >= 0,
  };
}

/**
 * Abbreviate large numbers (1.2M, 3.4B, etc.)
 */
export function abbreviateNumber(num: number): string {
  if (num >= 1_000_000_000) {
    return `${(num / 1_000_000_000).toFixed(1)}B`;
  }
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1)}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1)}K`;
  }
  return num.toFixed(0);
}
