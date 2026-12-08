"use client";

interface SidebarProps {
  activeStatus: string;
  onSelectStatus: (status: string) => void;
  onOpenCreate: () => void;
}

export default function Sidebar({
  activeStatus,
  onSelectStatus,
  onOpenCreate,
}: SidebarProps) {
  const menuItems = [
    { label: "Все задачи", value: "all" },
    { label: "Активные", value: "active" },
    { label: "Выполненные", value: "completed" },
  ];

  return (
    <aside className="w-full md:w-56 bg-white border-b md:border-b-0 md:border-r border-gray-300 p-4 shrink-0">
      <h2 className="font-bold text-lg text-gray-800 mb-4">Todo App</h2>

      <button
        onClick={onOpenCreate}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 px-3 rounded mb-4 cursor-pointer"
      >
        + Добавить задачу
      </button>

      <div className="flex md:flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.value}
            onClick={() => onSelectStatus(item.value)}
            className={`w-full text-left px-3 py-2 rounded text-sm cursor-pointer ${
              activeStatus === item.value
                ? "bg-blue-100 text-blue-700 font-medium"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </aside>
  );
}