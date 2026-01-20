interface TimestampProps {
  date: string;
}

export function Timestamp({ date }: TimestampProps) {
  const formatted = new Date(date).toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <p className="text-sm text-gray-500">
      Mis à jour : {formatted}
    </p>
  );
}
