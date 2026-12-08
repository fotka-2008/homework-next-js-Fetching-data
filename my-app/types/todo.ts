export type TodoPriority = "low" | "medium" | "high";

export interface TodoOwner {
  id: number;
  name: string;
}

export interface TodoImage {
  id: number;
  url: string;
}

export interface Todo {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  priority: TodoPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  userId: number;
  owner: TodoOwner | null;
  images: TodoImage[];
}

export interface TodosResponse {
  data: Todo[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface TodoStats {
  total: number;
  completed: number;
  active: number;
  overdue: number;
  byPriority: {
    low: number;
    medium: number;
    high: number;
  };
}

export interface TodoQueryParams {
  userId?: number;
  search?: string;
  isCompleted?: boolean;
  priority?: TodoPriority;
  sortBy?: "createdAt" | "name" | "dueDate" | "priority";
  sortOrder?: "asc" | "desc";
  page?: number;
  pageSize?: number;
}

export interface UpdateTodoPayload {
  name: string;
  description: string;
  userId: number;
  priority: TodoPriority;
  dueDate: string | null;
}

export interface OwnerOption {
  id: number;
  name: string;
}