'use client';

import { useState, useEffect } from 'react';
import { KPIData } from '@/types/kpi';
import { KPIGrid } from './KPIGrid';
import { RefreshButton } from '@/components/ui/RefreshButton';
import { Timestamp } from '@/components/ui/Timestamp';
import { ErrorMessage } from '@/components/ui/ErrorMessage';

interface DashboardClientProps {
  initialData?: KPIData;
}

async function fetchKPIs(): Promise<{ success: boolean; data?: KPIData; error?: string }> {
  try {
    const response = await fetch('/api/kpis');
    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, error: errorData.error?.message || 'Erreur serveur' };
    }
    const data = await response.json();
    return { success: true, data };
  } catch {
    return { success: false, error: 'Impossible de contacter le serveur' };
  }
}

export function DashboardClient({ initialData }: DashboardClientProps) {
  const [data, setData] = useState<KPIData | null>(initialData ?? null);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    const result = await fetchKPIs();

    if (result.success && result.data) {
      setData(result.data);
    } else {
      setError(result.error || 'Erreur inconnue');
    }

    setLoading(false);
  };

  useEffect(() => {
    if (initialData) return;

    let cancelled = false;

    (async () => {
      const result = await fetchKPIs();
      if (cancelled) return;

      if (result.success && result.data) {
        setData(result.data);
      } else {
        setError(result.error || 'Erreur inconnue');
      }
      setLoading(false);
    })();

    return () => { cancelled = true; };
  }, [initialData]);

  // État de chargement initial
  if (loading && !data) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
      </div>
    );
  }

  // État d'erreur
  if (error && !data) {
    return <ErrorMessage message={error} onRetry={loadData} />;
  }

  // Affichage normal
  return (
    <div className="space-y-6">
      {data && <KPIGrid data={data} />}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <RefreshButton onClick={loadData} loading={loading} />
        {data?.lastUpdated && <Timestamp date={data.lastUpdated} />}
      </div>

      {error && (
        <p className="text-center text-sm text-red-500">
          Erreur lors du rafraîchissement : {error}
        </p>
      )}
    </div>
  );
}
