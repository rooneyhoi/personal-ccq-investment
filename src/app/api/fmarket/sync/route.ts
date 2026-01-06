import { NextRequest, NextResponse } from 'next/server';
import { fmarketAPI, MockFmarketAPI } from '@/lib/fmarket-api';

const useMockAPI = !process.env.FMARKET_API_KEY;
const api = useMockAPI ? new MockFmarketAPI() : fmarketAPI;

/**
 * POST /api/fmarket/sync
 * Sync fund data from Fmarket to database
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { symbol, syncHistory } = body;

    if (!symbol) {
      return NextResponse.json(
        { error: 'Symbol is required' },
        { status: 400 }
      );
    }

    // Sync fund data
    await api.syncFundToDatabase(symbol);

    // Optionally sync price history
    if (syncHistory) {
      await api.syncPriceHistory(symbol, 90); // Last 90 days
    }

    return NextResponse.json({
      success: true,
      message: `Successfully synced ${symbol}`,
    });
  } catch (error: any) {
    console.error('Error syncing fund:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to sync fund' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/fmarket/sync
 * Sync all enabled funds
 */
export async function GET() {
  try {
    await api.syncAllEnabledFunds();

    return NextResponse.json({
      success: true,
      message: 'Successfully synced all enabled funds',
    });
  } catch (error: any) {
    console.error('Error syncing all funds:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to sync all funds' },
      { status: 500 }
    );
  }
}
