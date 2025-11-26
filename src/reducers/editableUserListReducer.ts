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
  EditableUserListState,
  Action
} from '../constants';

const initialState: EditableUserListState = {
  users: [],
  loading: false,
  error: null,
  editingEmail: null,
  updatingId: null,
  successMessage: null,
  searchText: '',
  sortKey: null,
  sortOrder: 'asc',
};

export const editableUserListReducer = (state = initialState, action: Action): EditableUserListState => {
  switch (action.type) {
    case FETCH_EDITABLE_USERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_EDITABLE_USERS_SUCCESS:
      // Transform User[] to UserDetails[] here, not in saga
      const userDetails = action.payload.map((user: any) => ({
        id: user.id,
        name: user.name,
        lastName: user.username || '',
        email: user.email || '',
      }));
      return {
        ...state,
        loading: false,
        users: userDetails,
        error: null,
      };

    case FETCH_EDITABLE_USERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case START_EDIT_EMAIL:
      return {
        ...state,
        editingEmail: action.payload,
      };

    case CHANGE_EMAIL_VALUE:
      if (!state.editingEmail) return state;
      return {
        ...state,
        editingEmail: {
          ...state.editingEmail,
          value: action.payload,
        },
      };

    case CANCEL_EDIT_EMAIL:
      return {
        ...state,
        editingEmail: null,
      };

    case UPDATE_USER_EMAIL_REQUEST:
      return {
        ...state,
        updatingId: action.payload.userId,
        editingEmail: null,
        // Optimistic update
        users: state.users.map(user => 
          user.id === action.payload.userId 
            ? { ...user, email: action.payload.email }
            : user
        ),
      };

    case UPDATE_USER_EMAIL_SUCCESS:
      // Find user name from current state
      const updatedUser = state.users.find(u => u.id === action.payload.userId);
      const userName = updatedUser ? updatedUser.name : `User ${action.payload.userId}`;
      return {
        ...state,
        updatingId: null,
        successMessage: `${userName} updated email to ${action.payload.email}`,
      };

    case UPDATE_USER_EMAIL_FAILURE:
      return {
        ...state,
        updatingId: null,
        error: action.payload.error,
        // Rollback optimistic update
        users: state.users.map(user => 
          user.id === action.payload.userId 
            ? { ...user, email: action.payload.originalEmail }
            : user
        ),
      };

    case SET_SEARCH_TEXT:
      return {
        ...state,
        searchText: action.payload,
      };

    case SET_SORT_KEY:
      return {
        ...state,
        sortKey: action.payload,
      };

    case SET_SORT_ORDER:
      return {
        ...state,
        sortOrder: action.payload,
      };

    case CLEAR_SORT:
      return {
        ...state,
        sortKey: null,
        sortOrder: 'asc',
      };

    case SET_SUCCESS_MESSAGE:
      return {
        ...state,
        successMessage: action.payload,
      };

    case CLEAR_SUCCESS_MESSAGE:
      return {
        ...state,
        successMessage: null,
      };

    default:
      return state;
  }
};
