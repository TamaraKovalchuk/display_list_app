import {
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_FAILURE,
  FETCH_USER_DETAILS_REQUEST,
  FETCH_USER_DETAILS_SUCCESS,
  FETCH_USER_DETAILS_FAILURE,
  User,
  UserDetails,
  Action
} from '../constants';

// Fetch Users Actions
export const fetchUsersRequest = (): Action => ({
  type: FETCH_USERS_REQUEST,
});

export const fetchUsersSuccess = (users: User[]): Action<User[]> => ({
  type: FETCH_USERS_SUCCESS,
  payload: users,
});

export const fetchUsersFailure = (error: string): Action<string> => ({
  type: FETCH_USERS_FAILURE,
  payload: error,
});

// Fetch User Details Actions
export const fetchUserDetailsRequest = (users: User[]): Action<User[]> => ({
  type: FETCH_USER_DETAILS_REQUEST,
  payload: users,
});

// /users API already contains all data, including email
export const fetchUserDetailsSuccess = (users: User[]): Action<User[]> => ({
  type: FETCH_USER_DETAILS_SUCCESS,
  payload: users,
});

export const fetchUserDetailsFailure = (error: string): Action<string> => ({
  type: FETCH_USER_DETAILS_FAILURE,
  payload: error,
});
