"use client";

interface PaginationProps {
  page: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (newPage: number) => void;
  onPageSizeChange: (newSize: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  pageSize,
  totalCount,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const safeTotalPages = totalPages > 0 ? totalPages : 1;

  return (
    <div className="bg-white border border-gray-300 rounded p-3 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 text-sm text-gray-700">
        <span>
          Страница <b>{page}</b> из <b>{safeTotalPages}</b> (всего: {totalCount})
        </span>

        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-800 bg-white"
        >
          <option value={6}>6 на стр.</option>
          <option value={10}>10 на стр.</option>
          <option value={20}>20 на стр.</option>
          <option value={50}>50 на стр.</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(1)}
          className="px-3 py-1 text-sm rounded border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
        >
          Первая
        </button>

        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="px-3 py-1 text-sm rounded border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
        >
          Назад
        </button>

        <button
          type="button"
          disabled={page >= safeTotalPages}
          onClick={() => onPageChange(page + 1)}
          className="px-3 py-1 text-sm rounded border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
        >
          Вперёд
        </button>
      </div>
    </div>
  );
}