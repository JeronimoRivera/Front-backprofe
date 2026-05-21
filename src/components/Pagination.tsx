import type {Meta} from '@/lib/types';

type PaginationProps = {
  meta: Meta;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const getPageItems = (currentPage: number, totalPages: number) => {
  const pages: Array<number | '...'> = [];
  if (totalPages <= 7) {
    return Array.from({length: totalPages}, (_, index) => index + 1);
  }

  pages.push(1);
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('...');
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }
  if (end < totalPages - 1) pages.push('...');
  pages.push(totalPages);

  return pages;
};

export function Pagination({meta, currentPage, onPageChange}: PaginationProps) {
  if (meta.totalPages <= 1) {
    return null;
  }

  const pages = getPageItems(currentPage, meta.totalPages);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-rose-800 bg-zinc-950 p-4 shadow-[0_0_0_1px_rgba(248,113,113,0.12)]">
      <p className="text-sm text-zinc-400">
        Página {currentPage} de {meta.totalPages} • {meta.total} boletas
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="rounded-full border border-rose-800 bg-transparent px-4 py-2 text-sm font-medium text-rose-100 hover:border-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Anterior
        </button>
        {pages.map((page, index) => (
          <button
            key={`${page}-${index}`}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ease-in-out ${page === currentPage ? 'bg-rose-800 text-rose-100' : 'bg-transparent text-zinc-300 hover:border hover:border-rose-800 hover:text-rose-200'}`}
            disabled={page === '...' || page === currentPage}
            onClick={() => typeof page === 'number' && onPageChange(page)}
          >
            {page}
          </button>
        ))}
        <button
          className="rounded-full border border-rose-800 bg-transparent px-4 py-2 text-sm font-medium text-rose-100 hover:border-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === meta.totalPages}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
