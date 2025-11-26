// User types
export interface User {
  id: number;
  name: string;
  username?: string;
  email?: string;
}

export interface UserDetails {
  id: number;
  name: string;
  lastName?: string;
  email: string;
}

// State types
export interface UserListState {
  users: User[];
  userDetails: UserDetails[];
  loading: boolean;
  error: string | null;
}

export interface EditableUserListState {
  users: UserDetails[];
  loading: boolean;
  error: string | null;
  editingEmail: EditingState | null;
  updatingId: number | null;
  successMessage: string | null;
  searchText: string;
  sortKey: SortKey;
  sortOrder: SortOrder;
}

// Editing types
export interface EditingState {
  userId: number;
  value: string;
}

export type SortKey = "name" | "lastName" | null;
export type SortOrder = "asc" | "desc";

// Root State
export interface RootState {
  userList: UserListState;
  editableUserList: EditableUserListState;
}

// Action types
export interface Action<T = any> {
  type: string;
  payload?: T;
  [key: string]: any;
}
