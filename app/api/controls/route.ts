import { NextResponse } from 'next/server';
import { getPool } from '../../../lib/db';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const pageSize = Math.min(parseInt(url.searchParams.get('pageSize') || '1000', 10), 5000);
    const offset = (page - 1) * pageSize;

    const pool = await getPool();
    const result = await pool.request()
      .input('offset', offset)
      .input('fetch', pageSize)
      .query('SELECT id, control_name, owner, status FROM controls ORDER BY id OFFSET @offset ROWS FETCH NEXT @fetch ROWS ONLY');

    return NextResponse.json({ rows: result.recordset, count: result.recordset.length });
  } catch (err: any) {
    console.error('API /api/controls error', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
