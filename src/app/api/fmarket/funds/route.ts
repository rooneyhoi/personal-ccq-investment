import { NextRequest, NextResponse } from 'next/server';
import { fmarketAPI, MockFmarketAPI } from '@/lib/fmarket-api';

// Mark route as dynamic
export const dynamic = 'force-dynamic';

const useMockAPI = !process.env.FMARKET_API_KEY;
const api = useMockAPI ? new MockFmarketAPI() : fmarketAPI;

/**
 * GET /api/fmarket/funds
 * Get all available funds
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const symbol = searchParams.get('symbol');

    if (symbol) {
      // Get specific fund
      const fundData = await api.getFundData(symbol);
      return NextResponse.json(fundData);
    }

    // Get all funds
    const funds = await api.getAllFunds();
    return NextResponse.json(funds);
  } catch (error: any) {
    console.error('Error fetching funds:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch funds' },
      { status: 500 }
    );
  }
}
