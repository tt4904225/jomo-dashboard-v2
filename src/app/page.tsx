import { DashboardClient } from '@/components/dashboard/DashboardClient';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <DashboardHeader subtitle="Suivi des ventes en temps réel" />
        <DashboardClient />
      </div>
    </main>
  );
}
