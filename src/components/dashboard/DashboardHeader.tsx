interface DashboardHeaderProps {
  subtitle?: string;
}

export function DashboardHeader({ subtitle }: DashboardHeaderProps) {
  return (
    <header className="text-center mb-8 md:mb-12">
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
        JOMO Dashboard
      </h1>
      {subtitle && (
        <p className="mt-2 text-sm md:text-base text-gray-500">
          {subtitle}
        </p>
      )}
    </header>
  );
}
