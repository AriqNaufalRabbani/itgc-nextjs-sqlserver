'use client';
import { useEffect, useMemo, useState } from 'react';
import { FixedSizeList as List } from 'react-window';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

function TableHeader() {
  return (
    <div className="grid grid-cols-4 font-semibold border-b bg-purple-50 p-2 sticky top-0 z-10">
      <div>ID</div>
      <div>Control</div>
      <div>Owner</div>
      <div>Status</div>
    </div>
  );
}

export default function DataTable() {
  // We'll load first page (1000) from server to demo; the server supports paging
  const { data, error } = useSWR('/api/controls?page=1&pageSize=1000', fetcher, { revalidateOnFocus: false });

  const rows = data?.rows ?? [];

  const Row = ({ index, style }: any) => {
    const row = rows[index];
    if (!row) return <div style={style} className="p-2">Loading...</div>;
    return (
      <div style={style} className={`grid grid-cols-4 border-b text-sm px-2 py-1 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
        <div>{row.id}</div>
        <div>{row.control_name}</div>
        <div>{row.owner}</div>
        <div>{row.status}</div>
      </div>
    );
  };

  return (
    <div className="mt-6">
      <h2 className="font-semibold mb-2">ITGC Control Register</h2>
      <div className="border rounded bg-white">
        <TableHeader />
        <div style={{ height: 480 }}>
          <List height={480} itemCount={rows.length} itemSize={34} width={'100%'}>
            {Row}
          </List>
        </div>
      </div>
    </div>
  );
}
