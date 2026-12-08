"use client";

import { Todo } from "../types/todo";

interface TodoDetailsModalProps {
  todo: Todo | null;
  loading: boolean;
  onClose: () => void;
}

export default function TodoDetailsModal({
  todo,
  loading,
  onClose,
}: TodoDetailsModalProps) {
  return !todo && !loading ? null : (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-gray-300 rounded w-full max-w-lg p-5 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
          <h2 className="text-base font-bold text-gray-800">
            {todo ? `Задача #${todo.id}` : "Загрузка задачи..."}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-lg cursor-pointer"
          >
            ×
          </button>
        </div>

        {loading ? (
          <div className="py-8 text-center text-sm text-gray-500">
            Загрузка данных...
          </div>
        ) : (
          todo && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded text-xs ${
                    todo.isCompleted
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {todo.isCompleted ? "Выполнено" : "Не выполнено"}
                </span>

                <span className="px-2.5 py-0.5 rounded text-xs uppercase bg-blue-100 text-blue-700">
                  Приоритет: {todo.priority}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800">{todo.name}</h3>
                <p className="text-sm text-gray-600 mt-1 whitespace-pre-line">
                  {todo.description}
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded p-3 text-sm space-y-1 text-gray-700">
                <p>
                  Владелец:{" "}
                  <b>
                    {todo.owner
                      ? `${todo.owner.name} (ID: ${todo.owner.id})`
                      : `User #${todo.userId}`}
                  </b>
                </p>
                <p>Срок: <b>{todo.dueDate ? todo.dueDate : "Не указан"}</b></p>
                <p>
                  Создано: <b>{new Date(todo.createdAt).toLocaleString("ru-RU")}</b>
                </p>
                <p>
                  Обновлено: <b>{new Date(todo.updatedAt).toLocaleString("ru-RU")}</b>
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Картинки ({todo.images.length})
                </p>
                {todo.images.length === 0 ? (
                  <p className="text-xs text-gray-400">Картинок нет</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {todo.images.map((img) => (
                      <a
                        key={img.id}
                        href={img.url}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded overflow-hidden border border-gray-300"
                      >
                        <img
                          src={img.url}
                          alt={todo.name}
                          className="w-full h-24 object-cover"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )
        )}

        <div className="pt-2 border-t border-gray-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded cursor-pointer"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}