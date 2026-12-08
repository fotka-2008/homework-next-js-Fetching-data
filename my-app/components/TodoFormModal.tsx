"use client";

import { FormEvent, useState } from "react";
import { OwnerOption, Todo, TodoPriority, UpdateTodoPayload } from "../types/todo";

interface TodoFormModalProps {
  isOpen: boolean;
  editingTodo: Todo | null;
  owners: OwnerOption[];
  submitting: boolean;
  onClose: () => void;
  onCreate: (formData: FormData) => Promise<void>;
  onUpdate: (id: number, payload: UpdateTodoPayload) => Promise<void>;
}

export default function TodoFormModal({
  isOpen,
  editingTodo,
  owners,
  submitting,
  onClose,
  onCreate,
  onUpdate,
}: TodoFormModalProps) {
  const [name, setName] = useState(editingTodo ? editingTodo.name : "");
  const [description, setDescription] = useState(editingTodo ? editingTodo.description : "");
  const [userId, setUserId] = useState(
    editingTodo ? String(editingTodo.userId) : owners[0] ? String(owners[0].id) : ""
  );
  const [priority, setPriority] = useState<TodoPriority>(
    editingTodo ? editingTodo.priority : "medium"
  );
  const [dueDate, setDueDate] = useState(
    editingTodo && editingTodo.dueDate ? editingTodo.dueDate : ""
  );
  const [files, setFiles] = useState<FileList | null>(null);
  const [localError, setLocalError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError("");

    const isInvalidCommon = !name.trim() || !description.trim() || !userId;
    const isMissingImage = !editingTodo && (!files || files.length === 0);

    const validationMessage = isInvalidCommon
      ? "Заполните название, описание и выберите владельца"
      : isMissingImage
        ? "Для создания задачи выберите хотя бы одну картинку"
        : "";

    setLocalError(validationMessage);

    const buildFormData = () => {
      const fd = new FormData();
      fd.append("name", name.trim());
      fd.append("description", description.trim());
      fd.append("userId", userId);
      fd.append("priority", priority);
      dueDate && fd.append("dueDate", dueDate);
      files && Array.from(files).forEach((file) => fd.append("images", file));
      return fd;
    };

    const runAction = () =>
      editingTodo
        ? onUpdate(editingTodo.id, {
            name: name.trim(),
            description: description.trim(),
            userId: Number(userId),
            priority,
            dueDate: dueDate || null,
          })
        : onCreate(buildFormData());

    !validationMessage && (await runAction());
  };

  return !isOpen ? null : (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-gray-300 rounded w-full max-w-md p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
          <h2 className="text-base font-bold text-gray-800">
            {editingTodo ? "Редактировать задачу" : "Новая задача"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-lg cursor-pointer"
          >
            ×
          </button>
        </div>

        {localError && (
          <div className="bg-red-100 border border-red-300 text-red-700 text-sm px-3 py-2 rounded">
            {localError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Название *</label>
            <input
              type="text"
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Название задачи"
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Описание *</label>
            <textarea
              rows={3}
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Описание задачи"
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Владелец *</label>
              <select
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800 bg-white"
              >
                <option value="">Выберите владельца</option>
                {owners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} (ID: {owner.id})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Приоритет</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TodoPriority)}
                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800 bg-white"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Дата выполнения</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-800"
            />
          </div>

          {!editingTodo && (
            <div>
              <label className="block text-sm text-gray-700 mb-1">Картинки *</label>
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(e) => setFiles(e.target.files)}
                className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm text-gray-700"
              />
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded cursor-pointer"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-3 py-1.5 text-sm text-white bg-blue-500 hover:bg-blue-600 rounded disabled:opacity-50 cursor-pointer"
            >
              {submitting ? "Сохранение..." : editingTodo ? "Сохранить" : "Создать"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}