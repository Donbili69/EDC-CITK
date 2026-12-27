interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="min-h-11 px-3 py-2 text-small text-ink-600 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
      >
        ← Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={`min-h-11 min-w-11 text-small transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal ${
            page === currentPage ? "bg-signal text-paper" : "text-ink-600 hover:bg-ink/5"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="min-h-11 px-3 py-2 text-small text-ink-600 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
      >
        Next →
      </button>
    </nav>
  );
}
