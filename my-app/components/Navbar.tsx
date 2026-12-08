"use client";

interface NavbarProps {
  totalCount: number;
  onOpenCreate: () => void;
  onRefresh: () => void;
}

export default function Navbar({
  totalCount,
  onOpenCreate,
  onRefresh,
}: NavbarProps) {
  return (
    <header className="bg-white border-b border-gray-300 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-lg font-bold text-gray-800">Список задач</h1>
        <p className="text-xs text-gray-500">Всего найдено: {totalCount}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onRefresh}
          className="px-3 py-1.5 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded cursor-pointer"
        >
          Обновить
        </button>
        <button
          onClick={onOpenCreate}
          className="px-3 py-1.5 text-sm text-white bg-blue-500 hover:bg-blue-600 rounded cursor-pointer"
        >
          + Новая задача
        </button>
      </div>
    </header>
  );
}