import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../constants';

// Base selector
const getEditableUserListState = (state: RootState) => state.editableUserList;

// Basic selectors
export const selectEditableUsers = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.users
);

export const selectEditableUsersLoading = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.loading
);

export const selectEditableUsersError = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.error
);

export const selectEditingEmail = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.editingEmail
);

export const selectUpdatingId = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.updatingId
);

export const selectSuccessMessage = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.successMessage
);

export const selectSearchText = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.searchText
);

export const selectSortKey = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.sortKey
);

export const selectSortOrder = createSelector(
  [getEditableUserListState],
  (editableUserListState) => editableUserListState.sortOrder
);

// Computed selectors
export const selectFilteredUsers = createSelector(
  [selectEditableUsers, selectSearchText],
  (users, searchText) => {
    if (!searchText.trim()) return users;
    
    const searchLower = searchText.toLowerCase();
    return users.filter(user =>
      user.name.toLowerCase().includes(searchLower) ||
      (user.lastName && user.lastName.toLowerCase().includes(searchLower))
    );
  }
);

export const selectSortedAndFilteredUsers = createSelector(
  [selectFilteredUsers, selectSortKey, selectSortOrder],
  (filteredUsers, sortKey, sortOrder) => {
    if (!sortKey) return filteredUsers;
    
    return [...filteredUsers].sort((a, b) => {
      const valA = (a[sortKey] || '').toLowerCase();
      const valB = (b[sortKey] || '').toLowerCase();
      
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }
);

export const selectHasSearchResults = createSelector(
  [selectFilteredUsers],
  (filteredUsers) => filteredUsers.length > 0
);

export const selectIsEditableUsersReady = createSelector(
  [selectEditableUsersLoading, selectEditableUsersError, selectEditableUsers],
  (loading, error, users) => !loading && !error && users.length > 0
);
