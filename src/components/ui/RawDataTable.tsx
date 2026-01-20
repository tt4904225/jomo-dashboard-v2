import { OrderRow } from '@/types/order';

interface RawDataTableProps {
  data: OrderRow[];
}

export function RawDataTable({ data }: RawDataTableProps) {
  if (data.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        Aucune donnée à afficher
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              ID Commande
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Date
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Total TTC
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Produit
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Quantité
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, index) => (
            <tr key={`${row.order_id}-${index}`}>
              <td className="px-4 py-3 text-sm text-gray-900">{row.order_id}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{row.date}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{row.total_ttc} €</td>
              <td className="px-4 py-3 text-sm text-gray-900">{row.article_title}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{row.article_quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
