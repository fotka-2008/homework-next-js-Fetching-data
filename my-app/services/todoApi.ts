import {
  OwnerOption,
  Todo,
  TodoQueryParams,
  TodoStats,
  TodosResponse,
  UpdateTodoPayload,
} from "../types/todo";

const API_URL = "https://to-dos-api.softclub.tj";

export async function getTodos(params: TodoQueryParams = {}): Promise<TodosResponse> {
  const entries: [string, string | number | boolean | undefined][] = [
    ["userId", params.userId],
    ["search", params.search?.trim()],
    ["isCompleted", params.isCompleted],
    ["priority", params.priority],
    ["sortBy", params.sortBy],
    ["sortOrder", params.sortOrder],
    ["page", params.page],
    ["pageSize", params.pageSize],
  ];

  const query = entries
    .filter((item) => item[1] !== undefined && item[1] !== "")
    .map((item) => `${item[0]}=${encodeURIComponent(String(item[1]))}`)
    .join("&");

  const fullUrl = query ? `${API_URL}/api/todos?${query}` : `${API_URL}/api/todos`;

  const res = await fetch(fullUrl, { cache: "no-store" });
  const data = await res.json();
  return res.ok ? data : Promise.reject(new Error(data.title || "Ошибка загрузки задач"));
}

export async function getTodoById(id: number): Promise<Todo> {
  const res = await fetch(`${API_URL}/api/todos/${id}`, { cache: "no-store" });
  const data = await res.json();
  return res.ok ? data : Promise.reject(new Error(data.title || "Задача не найдена"));
}

export async function getTodoStats(userId?: number): Promise<TodoStats> {
  const url = userId
    ? `${API_URL}/api/todos/stats?userId=${userId}`
    : `${API_URL}/api/todos/stats`;

  const res = await fetch(url, { cache: "no-store" });
  const data = await res.json();
  return res.ok ? data : Promise.reject(new Error(data.title || "Ошибка загрузки статистики"));
}

export async function createTodo(formData: FormData): Promise<Todo> {
  const res = await fetch(`${API_URL}/api/todos`, {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  const firstError = data.errors ? Object.values(data.errors).flat()[0] : "";
  return res.ok
    ? data
    : Promise.reject(new Error(String(firstError || data.title || "Ошибка создания задачи")));
}

export async function updateTodo(id: number, payload: UpdateTodoPayload): Promise<Todo> {
  const res = await fetch(`${API_URL}/api/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  const firstError = data.errors ? Object.values(data.errors).flat()[0] : "";
  return res.ok
    ? data
    : Promise.reject(new Error(String(firstError || data.title || "Ошибка обновления задачи")));
}

export async function deleteTodo(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/todos/${id}`, {
    method: "DELETE",
  });
  return res.ok ? undefined : Promise.reject(new Error("Ошибка удаления задачи"));
}

export async function toggleTodoStatus(id: number): Promise<Todo> {
  const res = await fetch(`${API_URL}/api/todos/${id}/status`, {
    method: "PATCH",
  });
  const data = await res.json();
  return res.ok ? data : Promise.reject(new Error(data.title || "Ошибка смены статуса"));
}

export async function addTodoImages(id: number, formData: FormData): Promise<Todo> {
  const res = await fetch(`${API_URL}/api/todos/${id}/images`, {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  const firstError = data.errors ? Object.values(data.errors).flat()[0] : "";
  return res.ok
    ? data
    : Promise.reject(new Error(String(firstError || data.title || "Ошибка загрузки фото")));
}

export async function deleteTodoImage(imageId: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/todos/images/${imageId}`, {
    method: "DELETE",
  });
  return res.ok ? undefined : Promise.reject(new Error("Ошибка удаления фото"));
}

export async function getOwners(): Promise<OwnerOption[]> {
  const res = await fetch(`${API_URL}/api/users?page=1&pageSize=100`, { cache: "no-store" });
  const result = await res.json();
  return res.ok && Array.isArray(result.data) ? result.data : [];
}