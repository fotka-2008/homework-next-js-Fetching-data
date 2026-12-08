"use client";

import { ChangeEvent } from "react";
import { Todo } from "../types/todo";

interface TodoCardProps {
  todo: Todo;
  onToggleStatus: (id: number) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
  onViewDetails: (id: number) => void;
  onAddImages: (id: number, files: FileList) => void;
  onDeleteImage: (imageId: number) => void;
}

export default function TodoCard({
  todo,
  onToggleStatus,
  onEdit,
  onDelete,
  onViewDetails,
  onAddImages,
  onDeleteImage,
}: TodoCardProps) {
  const priorityColor =
    todo.priority === "high"
      ? "bg-red-100 text-red-700"
      : todo.priority === "medium"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-gray-100 text-gray-700";

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    files && files.length > 0 && onAddImages(todo.id, files);
    e.target.value = "";
  };

  return (
    <div className="bg-white border border-gray-300 rounded p-4 flex flex-col justify-between gap-3">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onToggleStatus(todo.id)}
            className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer ${
              todo.isCompleted
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {todo.isCompleted ? "Выполнено" : "Не выполнено"}
          </button>

          <span className={`px-2 py-0.5 rounded text-xs uppercase ${priorityColor}`}>
            {todo.priority}
          </span>
        </div>

        <div>
          <h3
            className={`text-base font-bold ${
              todo.isCompleted ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {todo.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{todo.description}</p>
        </div>

        <div className="text-xs text-gray-600 space-y-1 bg-gray-50 border border-gray-200 p-2.5 rounded">
          <p>
            Владелец:{" "}
            <b>
              {todo.owner ? `${todo.owner.name} (ID: ${todo.owner.id})` : `User #${todo.userId}`}
            </b>
          </p>
          <p>Создано: {new Date(todo.createdAt).toLocaleDateString("ru-RU")}</p>
          <p>Срок: {todo.dueDate ? todo.dueDate : "Не указан"}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600">Картинки ({todo.images.length})</span>

            <label className="text-xs text-blue-600 hover:underline cursor-pointer">
              + Добавить фото
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            {todo.images.map((img) => (
              <div
                key={img.id}
                className="relative w-14 h-14 rounded overflow-hidden border border-gray-300"
              >
                <img
                  src={img.url}
                  alt={todo.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onDeleteImage(img.id)}
                  title="Удалить картинку"
                  className="absolute top-0 right-0 w-4 h-4 bg-red-600 text-white text-xs flex items-center justify-center cursor-pointer"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-gray-200 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(todo.id)}
          className="px-2.5 py-1 text-xs text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded cursor-pointer"
        >
          Открыть
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(todo)}
            className="px-2.5 py-1 text-xs text-yellow-800 bg-yellow-100 hover:bg-yellow-200 rounded cursor-pointer"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(todo.id)}
            className="px-2.5 py-1 text-xs text-red-700 bg-red-100 hover:bg-red-200 rounded cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}