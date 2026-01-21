import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 md:p-8">
      <div className="flex flex-col items-center gap-4 text-center">
        <AlertCircle className="w-10 h-10 md:w-12 md:h-12 text-red-500" />
        <div>
          <h3 className="text-lg font-semibold text-red-800 mb-1">
            Erreur de chargement
          </h3>
          <p className="text-red-600 text-sm md:text-base">{message}</p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm md:text-base transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Réessayer
          </button>
        )}
      </div>
    </div>
  );
}
