import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../constants';

// Base selector
const getUserListState = (state: RootState) => state.userList;

// Basic selectors
export const selectUsers = createSelector(
  [getUserListState],
  (userListState) => userListState.users
);

export const selectUserDetails = createSelector(
  [getUserListState],
  (userListState) => userListState.userDetails
);

export const selectUserListLoading = createSelector(
  [getUserListState],
  (userListState) => userListState.loading
);

export const selectUserListError = createSelector(
  [getUserListState],
  (userListState) => userListState.error
);

// Computed selectors
export const selectHasUsers = createSelector(
  [selectUsers],
  (users) => users.length > 0
);

export const selectHasUserDetails = createSelector(
  [selectUserDetails],
  (userDetails) => userDetails.length > 0
);

export const selectIsUserListReady = createSelector(
  [selectUserListLoading, selectUserListError, selectHasUserDetails],
  (loading, error, hasUserDetails) => !loading && !error && hasUserDetails
);
