"use client";

import { useCallback, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Pagination from "../components/Pagination";
import Sidebar from "../components/Sidebar";
import StatsCards from "../components/StatsCards";
import TodoCard from "../components/TodoCard";
import TodoDetailsModal from "../components/TodoDetailsModal";
import TodoFilters from "../components/TodoFilters";
import TodoFormModal from "../components/TodoFormModal";
import {
  addTodoImages,
  createTodo,
  deleteTodo,
  deleteTodoImage,
  getOwners,
  getTodoById,
  getTodos,
  getTodoStats,
  toggleTodoStatus,
  updateTodo,
} from "../services/todoApi";
import {
  OwnerOption,
  Todo,
  TodoPriority,
  TodoStats,
  UpdateTodoPayload,
} from "../types/todo";

export default function HomePage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [stats, setStats] = useState<TodoStats | null>(null);
  const [owners, setOwners] = useState<OwnerOption[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [userIdFilter, setUserIdFilter] = useState("");
  const [sortBy, setSortBy] = useState<"createdAt" | "name" | "dueDate" | "priority">("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    const isCompletedParam =
      statusFilter === "completed" ? true : statusFilter === "active" ? false : undefined;

    const userIdParam = userIdFilter ? Number(userIdFilter) : undefined;
    const priorityParam = priorityFilter ? (priorityFilter as TodoPriority) : undefined;

    try {
      const [todosRes, statsRes] = await Promise.all([
        getTodos({
          userId: userIdParam,
          search,
          isCompleted: isCompletedParam,
          priority: priorityParam,
          sortBy,
          sortOrder,
          page,
          pageSize,
        }),
        getTodoStats(userIdParam),
      ]);

      setTodos(todosRes.data);
      setTotalPages(todosRes.totalPages);
      setTotalCount(todosRes.totalCount);
      setStats(statsRes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка при загрузке данных");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, priorityFilter, userIdFilter, sortBy, sortOrder, page, pageSize]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    getOwners().then((list) => setOwners(list));
  }, []);

  const handleOpenCreate = () => {
    setEditingTodo(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setIsFormOpen(true);
  };

  const handleCreateTodo = async (formData: FormData) => {
    setSubmitting(true);
    try {
      await createTodo(formData);
      setIsFormOpen(false);
      setPage(1);
      await loadData();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Не удалось создать задачу");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateTodo = async (id: number, payload: UpdateTodoPayload) => {
    setSubmitting(true);
    try {
      await updateTodo(id, payload);
      setIsFormOpen(false);
      setEditingTodo(null);
      await loadData();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Не удалось обновить задачу");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    const confirmed = window.confirm("Вы действительно хотите удалить эту задачу?");
    try {
      confirmed && (await deleteTodo(id), await loadData());
    } catch (err) {
      alert(err instanceof Error ? err.message : "Ошибка удаления задачи");
    }
  };

  const handleToggleStatus = async (id: number) => {
    try {
      await toggleTodoStatus(id);
      await loadData();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Ошибка изменения статуса");
    }
  };

  const handleViewDetails = async (id: number) => {
    setDetailsLoading(true);
    setSelectedTodo(null);
    try {
      const fullTodo = await getTodoById(id);
      setSelectedTodo(fullTodo);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Не удалось загрузить задачу");
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleAddImages = async (id: number, files: FileList) => {
    const fd = new FormData();
    Array.from(files).forEach((file) => fd.append("images", file));
    try {
      await addTodoImages(id, fd);
      await loadData();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Ошибка загрузки картинок");
    }
  };

  const handleDeleteImage = async (imageId: number) => {
    const confirmed = window.confirm("Удалить эту картинку?");
    try {
      confirmed && (await deleteTodoImage(imageId), await loadData());
    } catch (err) {
      alert(err instanceof Error ? err.message : "Ошибка удаления картинки");
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPriorityFilter("");
    setUserIdFilter("");
    setSortBy("createdAt");
    setSortOrder("desc");
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      <Sidebar
        activeStatus={statusFilter}
        onSelectStatus={(val) => {
          setStatusFilter(val);
          setPage(1);
        }}
        onOpenCreate={handleOpenCreate}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          totalCount={totalCount}
          onOpenCreate={handleOpenCreate}
          onRefresh={loadData}
        />

        <main className="p-4 md:p-6 space-y-4 max-w-6xl w-full mx-auto">
          <StatsCards stats={stats} />

          <TodoFilters
            search={search}
            onSearchChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            statusFilter={statusFilter}
            onStatusFilterChange={(val) => {
              setStatusFilter(val);
              setPage(1);
            }}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={(val) => {
              setPriorityFilter(val);
              setPage(1);
            }}
            userIdFilter={userIdFilter}
            onUserIdFilterChange={(val) => {
              setUserIdFilter(val);
              setPage(1);
            }}
            sortBy={sortBy}
            onSortByChange={(val) => {
              setSortBy(val);
              setPage(1);
            }}
            sortOrder={sortOrder}
            onSortOrderChange={(val) => {
              setSortOrder(val);
              setPage(1);
            }}
            owners={owners}
            onReset={handleResetFilters}
          />

          {error && (
            <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded flex items-center justify-between gap-3">
              <span className="text-sm">{error}</span>
              <button
                type="button"
                onClick={loadData}
                className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer"
              >
                Повторить
              </button>
            </div>
          )}

          {loading ? (
            <div className="bg-white border border-gray-300 rounded p-10 text-center text-gray-500 text-sm">
              Загрузка задач...
            </div>
          ) : todos.length === 0 ? (
            <div className="bg-white border border-gray-300 rounded p-10 text-center space-y-2">
              <p className="text-gray-700 font-medium">Задачи не найдены</p>
              <p className="text-xs text-gray-500">
                Измените фильтры или создайте новую задачу
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {todos.map((todo) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  onToggleStatus={handleToggleStatus}
                  onEdit={handleOpenEdit}
                  onDelete={handleDeleteTodo}
                  onViewDetails={handleViewDetails}
                  onAddImages={handleAddImages}
                  onDeleteImage={handleDeleteImage}
                />
              ))}
            </div>
          )}

          <Pagination
            page={page}
            totalPages={totalPages}
            pageSize={pageSize}
            totalCount={totalCount}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        </main>
      </div>

      {isFormOpen && (
        <TodoFormModal
          key={editingTodo ? `edit-${editingTodo.id}` : "create-new"}
          isOpen={isFormOpen}
          editingTodo={editingTodo}
          owners={owners}
          submitting={submitting}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTodo(null);
          }}
          onCreate={handleCreateTodo}
          onUpdate={handleUpdateTodo}
        />
      )}

      <TodoDetailsModal
        todo={selectedTodo}
        loading={detailsLoading}
        onClose={() => {
          setSelectedTodo(null);
          setDetailsLoading(false);
        }}
      />
    </div>
  );
}