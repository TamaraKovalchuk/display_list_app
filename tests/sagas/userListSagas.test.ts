import { expectSaga } from 'redux-saga-test-plan';
import { call } from 'redux-saga/effects';
import { userListSaga } from '../../src/sagas/userListSagas';
import { userAPI } from '../../src/api';
import {
  FETCH_USERS_REQUEST,
  FETCH_USER_DETAILS_REQUEST,
} from '../../src/constants';
import {
  fetchUsersSuccess,
  fetchUsersFailure,
  fetchUserDetailsSuccess,
  fetchUserDetailsFailure,
} from '../../src/actions';

describe('userListSagas', () => {
  describe('fetchUsersSaga', () => {
    it('should fetch users successfully', () => {
      const mockUsers = [{ id: 1, name: 'John', email: 'john@example.com' }];

      return expectSaga(userListSaga)
        .provide([
          [call(userAPI.fetchUsers), mockUsers]
        ])
        .put(fetchUsersSuccess(mockUsers))
        .dispatch({ type: FETCH_USERS_REQUEST })
        .run();
    });

    it('should handle fetch users error', () => {
      const error = new Error('Network error');

      return expectSaga(userListSaga)
        .provide([
          [call(userAPI.fetchUsers), Promise.reject(error)]
        ])
        .put(fetchUsersFailure('Помилка завантаження користувачів'))
        .dispatch({ type: FETCH_USERS_REQUEST })
        .run();
    });
  });

  describe('fetchUserDetailsSaga', () => {
    it('should process user details successfully', () => {
      const mockUsers = [{ id: 1, name: 'John', email: 'john@example.com' }];

      return expectSaga(userListSaga)
        .put(fetchUserDetailsSuccess(mockUsers))
        .dispatch({ type: FETCH_USER_DETAILS_REQUEST, payload: mockUsers })
        .run();
    });

    it('should handle empty users array', () => {
      return expectSaga(userListSaga)
        .put(fetchUserDetailsSuccess([]))
        .dispatch({ type: FETCH_USER_DETAILS_REQUEST, payload: [] })
        .run();
    });

    it('should handle undefined payload', () => {
      return expectSaga(userListSaga)
        .put(fetchUserDetailsSuccess([]))
        .dispatch({ type: FETCH_USER_DETAILS_REQUEST, payload: undefined })
        .run();
    });
  });
});
