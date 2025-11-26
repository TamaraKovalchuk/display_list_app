import { all } from 'redux-saga/effects';
import { userListSaga } from './userListSagas';
import { editableUserListSaga } from './editableUserListSagas';

export function* rootSaga() {
  yield all([
    userListSaga(),
    editableUserListSaga(),
  ]);
}
