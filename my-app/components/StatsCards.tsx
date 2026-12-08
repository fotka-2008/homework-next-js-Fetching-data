"use client";

import { TodoStats } from "../types/todo";

interface StatsCardsProps {
  stats: TodoStats | null;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Всего задач",
      value: stats ? stats.total : 0,
      color: "text-gray-800",
    },
    {
      title: "Выполнено",
      value: stats ? stats.completed : 0,
      color: "text-green-600",
    },
    {
      title: "Не выполнено",
      value: stats ? stats.active : 0,
      color: "text-blue-600",
    },
    {
      title: "Просрочено",
      value: stats ? stats.overdue : 0,
      color: "text-red-600",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white border border-gray-300 rounded p-4"
          >
            <p className="text-sm text-gray-500">{card.title}</p>
            <p className={`text-2xl font-bold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-300 rounded p-3 flex flex-wrap items-center gap-4 text-sm text-gray-700">
        <span className="font-medium">По приоритету:</span>
        <span>
          Low: <b>{stats ? stats.byPriority.low : 0}</b>
        </span>
        <span>
          Medium: <b>{stats ? stats.byPriority.medium : 0}</b>
        </span>
        <span>
          High: <b>{stats ? stats.byPriority.high : 0}</b>
        </span>
      </div>
    </div>
  );
}