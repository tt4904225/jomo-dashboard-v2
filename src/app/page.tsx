'use client';

import { useState, useEffect } from 'react';
import { OrderRow } from '@/types/order';
import { fetchSheetData } from '@/lib/api-client';
import { RawDataTable } from '@/components/ui/RawDataTable';
import { RefreshButton } from '@/components/ui/RefreshButton';
import { Timestamp } from '@/components/ui/Timestamp';
import { ErrorMessage } from '@/components/ui/ErrorMessage';

export default function HomePage() {
  const [data, setData] = useState<OrderRow[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    const result = await fetchSheetData();

    if (result.success && result.data) {
      setData(result.data.data);
      setLastUpdated(result.data.lastUpdated);
    } else {
      setError(result.error || 'Erreur inconnue');
    }

    setLoading(false);
  };

  useEffect(() => {
    const initialLoad = async () => {
      setLoading(true);
      setError(null);

      const result = await fetchSheetData();

      if (result.success && result.data) {
        setData(result.data.data);
        setLastUpdated(result.data.lastUpdated);
      } else {
        setError(result.error || 'Erreur inconnue');
      }

      setLoading(false);
    };

    initialLoad();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            JOMO Dashboard - Données Brutes
          </h1>
          <div className="flex items-center gap-4">
            {lastUpdated && <Timestamp date={lastUpdated} />}
            <RefreshButton onClick={loadData} loading={loading} />
          </div>
        </header>

        {error ? (
          <ErrorMessage message={error} onRetry={loadData} />
        ) : (
          <RawDataTable data={data} />
        )}
      </div>
    </main>
  );
}
