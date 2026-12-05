function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3) return [1, 2, 3, 4, "...", total];
  if (current >= total - 2)
    return [1, "...", total - 3, total - 2, total - 1, total];
  return [1, "...", current - 1, current, current + 1, "...", total];
}

export default function Pagination({ page, totalItems, perPage, onChange }) {
  if (totalItems === 0) return null;
  const totalPages = Math.ceil(totalItems / perPage);
  const start = (page - 1) * perPage + 1;
  const end = Math.min(page * perPage, totalItems);

  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm">
      <p className="text-gray-500">
        Showing {start} to {end} of {totalItems} results
      </p>
      <nav className="flex items-center gap-1" aria-label="Halaman">
        <button
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
          className="px-2 text-gray-600 disabled:opacity-40"
        >
          ← Previous
        </button>
        {pageList(page, totalPages).map((p, i) =>
          p === "..." ? (
            <span key={`gap-${i}`} className="px-2 text-gray-400">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onChange(p)}
              aria-current={p === page ? "page" : undefined}
              className={`size-8 rounded-md ${p === page ? "bg-primary text-white" : "text-gray-600 hover:bg-gray-100"}`}
            >
              {p}
            </button>
          ),
        )}
        <button
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
          className="px-2 text-gray-600 disabled:opacity-40"
        >
          Next →
        </button>
      </nav>
    </div>
  );
}
