import {
  FETCH_EDITABLE_USERS_REQUEST,
  FETCH_EDITABLE_USERS_SUCCESS,
  FETCH_EDITABLE_USERS_FAILURE,
  START_EDIT_EMAIL,
  CHANGE_EMAIL_VALUE,
  CANCEL_EDIT_EMAIL,
  UPDATE_USER_EMAIL_REQUEST,
  UPDATE_USER_EMAIL_SUCCESS,
  UPDATE_USER_EMAIL_FAILURE,
  SET_SEARCH_TEXT,
  SET_SORT_KEY,
  SET_SORT_ORDER,
  CLEAR_SORT,
  SET_SUCCESS_MESSAGE,
  CLEAR_SUCCESS_MESSAGE,
  User,
  EditingState,
  SortKey,
  SortOrder,
  Action
} from '../constants';

// Fetch Editable Users Actions
export const fetchEditableUsersRequest = (): Action => ({
  type: FETCH_EDITABLE_USERS_REQUEST,
});

// Now accepting raw User[], transformation is done by reducer
export const fetchEditableUsersSuccess = (users: User[]): Action<User[]> => ({
  type: FETCH_EDITABLE_USERS_SUCCESS,
  payload: users,
});

export const fetchEditableUsersFailure = (error: string): Action<string> => ({
  type: FETCH_EDITABLE_USERS_FAILURE,
  payload: error,
});

// Email Editing Actions
export const startEditEmail = (userId: number, currentEmail: string): Action<EditingState> => ({
  type: START_EDIT_EMAIL,
  payload: { userId, value: currentEmail },
});

export const changeEmailValue = (value: string): Action<string> => ({
  type: CHANGE_EMAIL_VALUE,
  payload: value,
});

export const cancelEditEmail = (): Action => ({
  type: CANCEL_EDIT_EMAIL,
});

// Update Email Actions - adding originalEmail
export const updateUserEmailRequest = (payload: { userId: number; email: string; originalEmail: string }): Action<{ userId: number; email: string; originalEmail: string }> => ({
  type: UPDATE_USER_EMAIL_REQUEST,
  payload,
});

export const updateUserEmailSuccess = (userId: number, email: string): Action<{ userId: number; email: string }> => ({
  type: UPDATE_USER_EMAIL_SUCCESS,
  payload: { userId, email },
});

export const updateUserEmailFailure = (userId: number, originalEmail: string, error: string): Action<{ userId: number; originalEmail: string; error: string }> => ({
  type: UPDATE_USER_EMAIL_FAILURE,
  payload: { userId, originalEmail, error },
});

// Search and Sort Actions
export const setSearchText = (searchText: string): Action<string> => ({
  type: SET_SEARCH_TEXT,
  payload: searchText,
});

export const setSortKey = (sortKey: SortKey): Action<SortKey> => ({
  type: SET_SORT_KEY,
  payload: sortKey,
});

export const setSortOrder = (sortOrder: SortOrder): Action<SortOrder> => ({
  type: SET_SORT_ORDER,
  payload: sortOrder,
});

export const clearSort = (): Action => ({
  type: CLEAR_SORT,
});

// UI Actions
// Success message actions (exported individually)
export const setSuccessMessage = (message: string): Action<string> => ({
  type: SET_SUCCESS_MESSAGE,
  payload: message,
});

export const clearSuccessMessage = (): Action => ({
  type: CLEAR_SUCCESS_MESSAGE,
});
