export function Skeleton({ count = 8 }) {
  return (
    <div
      className="grid grid-cols-2 gap-6 md:grid-cols-4"
      aria-busy="true"
      aria-label="Memuat berita"
    >
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[4/3] rounded-lg bg-gray-200" />
          <div className="mt-3 h-3 rounded bg-gray-200" />
          <div className="mt-2 h-3 w-2/3 rounded bg-gray-200" />
        </div>
      ))}
    </div>
  );
}

export function ErrorState({ onRetry }) {
  return (
    <div
      className="rounded-lg border border-red-100 bg-red-50 p-8 text-center"
      role="alert"
    >
      <p className="font-semibold text-red-700">Berita gagal dimuat.</p>
      <p className="mt-1 text-sm text-red-600">
        Periksa koneksi internet, lalu coba lagi.
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded-md bg-primary px-4 py-2 text-sm text-white"
        >
          Coba lagi
        </button>
      )}
    </div>
  );
}

export function EmptyState({ text }) {
  return (
    <p className="rounded-lg bg-gray-50 p-8 text-center text-sm text-gray-500">
      {text}
    </p>
  );
}
