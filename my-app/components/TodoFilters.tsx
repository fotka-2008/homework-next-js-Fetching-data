"use client";

import { OwnerOption } from "../types/todo";

interface TodoFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (value: string) => void;
  userIdFilter: string;
  onUserIdFilterChange: (value: string) => void;
  sortBy: "createdAt" | "name" | "dueDate" | "priority";
  onSortByChange: (value: "createdAt" | "name" | "dueDate" | "priority") => void;
  sortOrder: "asc" | "desc";
  onSortOrderChange: (value: "asc" | "desc") => void;
  owners: OwnerOption[];
  onReset: () => void;
}

export default function TodoFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  userIdFilter,
  onUserIdFilterChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  owners,
  onReset,
}: TodoFiltersProps) {
  return (
    <div className="bg-white border border-gray-300 rounded p-4 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Поиск..."
          className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-800"
        />

        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 bg-white"
        >
          <option value="all">Все статусы</option>
          <option value="active">Не выполнено</option>
          <option value="completed">Выполнено</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 bg-white"
        >
          <option value="">Все приоритеты</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select
          value={userIdFilter}
          onChange={(e) => onUserIdFilterChange(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 bg-white"
        >
          <option value="">Все владельцы</option>
          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.name} (ID: {owner.id})
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-200">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-600">Сортировка:</span>
          <select
            value={sortBy}
            onChange={(e) =>
              onSortByChange(e.target.value as "createdAt" | "name" | "dueDate" | "priority")
            }
            className="border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800 bg-white"
          >
            <option value="createdAt">По дате создания</option>
            <option value="dueDate">По дате выполнения</option>
            <option value="priority">По приоритету</option>
            <option value="name">По названию</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => onSortOrderChange(e.target.value as "asc" | "desc")}
            className="border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800 bg-white"
          >
            <option value="desc">По убыванию</option>
            <option value="asc">По возрастанию</option>
          </select>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="px-3 py-1.5 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded cursor-pointer"
        >
          Сбросить
        </button>
      </div>
    </div>
  );
}