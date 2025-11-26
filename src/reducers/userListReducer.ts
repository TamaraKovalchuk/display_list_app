import {
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_FAILURE,
  FETCH_USER_DETAILS_REQUEST,
  FETCH_USER_DETAILS_SUCCESS,
  FETCH_USER_DETAILS_FAILURE,
  UserListState,
  UserDetails,
  Action,
  ERROR_MESSAGES
} from '../constants';

const initialState: UserListState = {
  users: [],
  userDetails: [],
  loading: false,
  error: null,
};

export const userListReducer = (state = initialState, action: Action): UserListState => {
  switch (action.type) {
    case FETCH_USERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        loading: false,
        users: action.payload,
        error: null,
      };

    case FETCH_USERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case FETCH_USER_DETAILS_REQUEST:
      return {
        ...state,
        // Don't change loading, as users are already loaded
        error: null,
      };

    case FETCH_USER_DETAILS_SUCCESS:
      // Transform User[] to UserDetails[] - API /users already contains email
      const users = action.payload;
      // Handle empty data in reducer, not in saga
      const userDetails: UserDetails[] = users && users.length > 0 
        ? users.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email || ERROR_MESSAGES.EMAIL_NOT_FOUND,
          }))
        : [];
      return {
        ...state,
        userDetails,
        error: null,
      };

    case FETCH_USER_DETAILS_FAILURE:
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};
