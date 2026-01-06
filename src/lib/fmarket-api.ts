/**
 * Fmarket.vn API Integration
 * Documentation: https://fmarket.vn/api-docs (hypothetical)
 */

import axios, { AxiosInstance } from 'axios';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface FmarketFundData {
  symbol: string;
  name: string;
  nav: number;
  navDate: string;
  change: number;
  changePercent: number;
  volume?: number;
  aum?: number;
}

export interface FmarketPriceHistory {
  date: string;
  nav: number;
  volume?: number;
  high?: number;
  low?: number;
}

export class FmarketAPI {
  private client: AxiosInstance;
  private apiKey: string;
  private baseURL: string;

  constructor() {
    this.apiKey = process.env.FMARKET_API_KEY || '';
    this.baseURL = process.env.FMARKET_API_URL || 'https://api.fmarket.vn';
    
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    // Add request/response interceptors for logging
    this.client.interceptors.request.use(
      (config) => {
        console.log(`[Fmarket API] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      async (response) => {
        // Log API call
        await this.logApiCall({
          provider: 'fmarket',
          endpoint: response.config.url || '',
          method: response.config.method || 'GET',
          statusCode: response.status,
          responseData: response.data,
        });
        return response;
      },
      async (error) => {
        // Log error
        await this.logApiCall({
          provider: 'fmarket',
          endpoint: error.config?.url || '',
          method: error.config?.method || 'GET',
          statusCode: error.response?.status || 500,
          error: error.message,
        });
        throw error;
      }
    );
  }

  /**
   * Get current NAV for a fund
   */
  async getFundData(symbol: string): Promise<FmarketFundData> {
    try {
      const response = await this.client.get(`/v1/funds/${symbol}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching fund ${symbol}:`, error);
      throw error;
    }
  }

  /**
   * Get price history for a fund
   */
  async getPriceHistory(
    symbol: string,
    from: string,
    to: string
  ): Promise<FmarketPriceHistory[]> {
    try {
      const response = await this.client.get(`/v1/funds/${symbol}/history`, {
        params: { from, to },
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching price history for ${symbol}:`, error);
      throw error;
    }
  }

  /**
   * Get all available funds
   */
  async getAllFunds(): Promise<FmarketFundData[]> {
    try {
      const response = await this.client.get('/v1/funds');
      return response.data;
    } catch (error) {
      console.error('Error fetching all funds:', error);
      throw error;
    }
  }

  /**
   * Search funds by keyword
   */
  async searchFunds(keyword: string): Promise<FmarketFundData[]> {
    try {
      const response = await this.client.get('/v1/funds/search', {
        params: { q: keyword },
      });
      return response.data;
    } catch (error) {
      console.error(`Error searching funds with keyword ${keyword}:`, error);
      throw error;
    }
  }

  /**
   * Sync fund data to database
   */
  async syncFundToDatabase(symbol: string): Promise<void> {
    try {
      const fundData = await this.getFundData(symbol);
      
      await prisma.fund.upsert({
        where: { symbol },
        update: {
          currentNav: fundData.nav,
          previousNav: fundData.nav - (fundData.change || 0),
          navDate: new Date(fundData.navDate),
          aum: fundData.aum,
          updatedAt: new Date(),
        },
        create: {
          symbol: fundData.symbol,
          name: fundData.name,
          fundType: 'OPEN_END', // Default, should be determined
          providerName: 'Unknown',
          currentNav: fundData.nav,
          previousNav: fundData.nav - (fundData.change || 0),
          navDate: new Date(fundData.navDate),
          aum: fundData.aum,
          fmarketEnabled: true,
        },
      });

      console.log(`✅ Synced ${symbol} to database`);
    } catch (error) {
      console.error(`Error syncing ${symbol} to database:`, error);
      throw error;
    }
  }

  /**
   * Sync price history to database
   */
  async syncPriceHistory(symbol: string, days: number = 30): Promise<void> {
    try {
      const fund = await prisma.fund.findUnique({ where: { symbol } });
      if (!fund) {
        throw new Error(`Fund ${symbol} not found in database`);
      }

      const to = new Date().toISOString().split('T')[0];
      const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0];

      const history = await this.getPriceHistory(symbol, from, to);

      // Bulk insert price history
      for (const item of history) {
        await prisma.priceHistory.upsert({
          where: {
            fundId_date: {
              fundId: fund.id,
              date: new Date(item.date),
            },
          },
          update: {
            nav: item.nav,
            volume: item.volume,
            high: item.high,
            low: item.low,
          },
          create: {
            fundId: fund.id,
            date: new Date(item.date),
            nav: item.nav,
            volume: item.volume,
            high: item.high,
            low: item.low,
            source: 'fmarket',
          },
        });
      }

      console.log(`✅ Synced ${history.length} price records for ${symbol}`);
    } catch (error) {
      console.error(`Error syncing price history for ${symbol}:`, error);
      throw error;
    }
  }

  /**
   * Batch sync all funds with Fmarket enabled
   */
  async syncAllEnabledFunds(): Promise<void> {
    try {
      const funds = await prisma.fund.findMany({
        where: { fmarketEnabled: true },
      });

      console.log(`🔄 Syncing ${funds.length} funds...`);

      for (const fund of funds) {
        try {
          await this.syncFundToDatabase(fund.symbol);
          await new Promise((resolve) => setTimeout(resolve, 1000)); // Rate limiting
        } catch (error) {
          console.error(`Failed to sync ${fund.symbol}:`, error);
        }
      }

      console.log('✅ Batch sync completed');
    } catch (error) {
      console.error('Error in batch sync:', error);
      throw error;
    }
  }

  /**
   * Log API call to database
   */
  private async logApiCall(data: {
    provider: string;
    endpoint: string;
    method: string;
    statusCode: number;
    requestData?: any;
    responseData?: any;
    duration?: number;
    error?: string;
  }): Promise<void> {
    try {
      await prisma.apiLog.create({
        data: {
          provider: data.provider,
          endpoint: data.endpoint,
          method: data.method.toUpperCase(),
          statusCode: data.statusCode,
          requestData: data.requestData,
          responseData: data.responseData,
          duration: data.duration,
          error: data.error,
        },
      });
    } catch (error) {
      // Silent fail for logging
      console.error('Failed to log API call:', error);
    }
  }
}

// Export singleton instance
export const fmarketAPI = new FmarketAPI();

// Mock data for development (when API is not available)
export const mockFmarketData: Record<string, FmarketFundData> = {
  VESAF: {
    symbol: 'VESAF',
    name: 'QUỸ ĐẦU TƯ CỔ PHIẾU TIẾP CẬN THỊ TRƯỜNG VINACAPITAL',
    nav: 433090.60,
    navDate: '2025-12-16',
    change: -1028.07,
    changePercent: -0.24,
    aum: 415001000.98,
  },
  DCDS: {
    symbol: 'DCDS',
    name: 'QUỸ ĐẦU TƯ CHỨNG KHOÁN NĂNG ĐỘNG DC',
    nav: 106117.30,
    navDate: '2025-12-10',
    change: -751.42,
    changePercent: -0.70,
    aum: 98823419.29,
  },
  TCBF: {
    symbol: 'TCBF',
    name: 'QUỸ ĐẦU TƯ CỔ PHIẾU TCB',
    nav: 49160.09,
    navDate: '2025-12-15',
    change: 160.09,
    changePercent: 0.33,
    aum: 655662602.07,
  },
  VNDBF: {
    symbol: 'VNDBF',
    name: 'QUỸ ĐẦU TƯ TRÁI PHIẾU VIỆT NAM',
    nav: 12500.00,
    navDate: '2025-12-16',
    change: 20.00,
    changePercent: 0.16,
    aum: 238025157.60,
  },
};

/**
 * Mock API for development
 */
export class MockFmarketAPI extends FmarketAPI {
  async getFundData(symbol: string): Promise<FmarketFundData> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
    
    const data = mockFmarketData[symbol];
    if (!data) {
      throw new Error(`Fund ${symbol} not found`);
    }
    
    return data;
  }

  async getAllFunds(): Promise<FmarketFundData[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return Object.values(mockFmarketData);
  }

  async getPriceHistory(
    symbol: string,
    from: string,
    to: string
  ): Promise<FmarketPriceHistory[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Generate mock history
    const history: FmarketPriceHistory[] = [];
    const startDate = new Date(from);
    const endDate = new Date(to);
    const baseNav = mockFmarketData[symbol]?.nav || 100000;
    
    let currentNav = baseNav * 0.9;
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      if (d.getDay() === 0 || d.getDay() === 6) continue;
      
      const change = (Math.random() - 0.48) * 0.015;
      currentNav = currentNav * (1 + change);
      
      history.push({
        date: d.toISOString().split('T')[0],
        nav: Number(currentNav.toFixed(2)),
      });
    }
    
    return history;
  }
}
