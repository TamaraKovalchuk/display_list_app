import { call, put, takeLatest, delay, all } from 'redux-saga/effects';
import { userAPI } from '../api';
import {
  FETCH_EDITABLE_USERS_REQUEST,
  UPDATE_USER_EMAIL_REQUEST,
  SET_SUCCESS_MESSAGE,
  User,
  Action,
  ERROR_MESSAGES,
  SUCCESS_MESSAGE_DURATION
} from '../constants';
import {
  fetchEditableUsersSuccess,
  fetchEditableUsersFailure,
  updateUserEmailSuccess,
  updateUserEmailFailure,
  clearSuccessMessage,
} from '../actions';


function* fetchEditableUsersSaga(): Generator<any, void, any> {
  try {
    const users: User[] = yield call(userAPI.fetchUsers);
    yield put(fetchEditableUsersSuccess(users));
  } catch (error: any) {
    console.error('Error fetching editable users:', error);
    yield put(fetchEditableUsersFailure(ERROR_MESSAGES.FETCH_USERS_ERROR));
  }
}

// Update user email saga - API call only
function* updateUserEmailSaga(action: Action<{ userId: number; email: string; originalEmail: string }>): Generator<any, void, any> {
  try {
    if (!action.payload) return;
    
    const { userId, email, originalEmail } = action.payload;
    
    // API call to sync with server (optimistic update already happened in reducer)
    yield call(userAPI.updateUserEmail, userId, email);
    
    yield put(updateUserEmailSuccess(userId, email));
    
  } catch (error: any) {
    console.error('Error updating user email:', error);
    
    if (!action.payload) return;
    
    // Revert to original email that was passed
    yield put(updateUserEmailFailure(
      action.payload.userId, 
      action.payload.originalEmail, 
      ERROR_MESSAGES.UPDATE_EMAIL_ERROR
    ));
  }
}

// Auto-clear success message saga
function* clearSuccessMessageSaga(): Generator<any, void, any> {
  yield delay(SUCCESS_MESSAGE_DURATION);
  yield put(clearSuccessMessage());
}

// Combined watcher saga
export function* editableUserListSaga() {
  yield all([
    takeLatest(FETCH_EDITABLE_USERS_REQUEST, fetchEditableUsersSaga),
    takeLatest(UPDATE_USER_EMAIL_REQUEST, updateUserEmailSaga),
    takeLatest(SET_SUCCESS_MESSAGE, clearSuccessMessageSaga),
  ]);
}
