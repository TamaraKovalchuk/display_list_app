import { call, put, takeLatest, all } from 'redux-saga/effects';
import { userAPI } from '../api';
import {
  FETCH_USERS_REQUEST,
  FETCH_USER_DETAILS_REQUEST,
  User,
  Action,
  ERROR_MESSAGES
} from '../constants';
import {
  fetchUsersSuccess,
  fetchUsersFailure,
  fetchUserDetailsSuccess,
  fetchUserDetailsFailure,
} from '../actions';

// Fetch users saga
function* fetchUsersSaga(): Generator<any, void, any> {
  try {
    const users: User[] = yield call(userAPI.fetchUsers);
    yield put(fetchUsersSuccess(users));
  } catch (error: any) {
    console.error('Error fetching users:', error);
    yield put(fetchUsersFailure(ERROR_MESSAGES.FETCH_USERS_ERROR));
  }
}

// Fetch user details saga - API /users already contains all data!
function* fetchUserDetailsSaga(action: Action<User[]>): Generator<any, void, any> {
  try {
    // No need for additional requests - /users already contains email!
    // Just pass data to reducer for transformation (let reducer handle validation)
    yield put(fetchUserDetailsSuccess(action.payload || []));
  } catch (error: any) {
    console.error('Error processing user details:', error);
    yield put(fetchUserDetailsFailure(ERROR_MESSAGES.FETCH_USER_DETAILS_ERROR));
  }
}

// Combined watcher saga
export function* userListSaga() {
  yield all([
    takeLatest(FETCH_USERS_REQUEST, fetchUsersSaga),
    takeLatest(FETCH_USER_DETAILS_REQUEST, fetchUserDetailsSaga),
  ]);
}
