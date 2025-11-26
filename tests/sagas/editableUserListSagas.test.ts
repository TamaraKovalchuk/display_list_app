import { expectSaga } from 'redux-saga-test-plan';
import { call } from 'redux-saga/effects';
import { editableUserListSaga } from '../../src/sagas/editableUserListSagas';
import { userAPI } from '../../src/api';
import {
  FETCH_EDITABLE_USERS_REQUEST,
  UPDATE_USER_EMAIL_REQUEST,
} from '../../src/constants';
import {
  fetchEditableUsersSuccess,
  fetchEditableUsersFailure,
  updateUserEmailSuccess,
  updateUserEmailFailure,
} from '../../src/actions';

describe('editableUserListSagas', () => {
  describe('fetchEditableUsersSaga', () => {
    it('should fetch editable users successfully', () => {
      const mockUsers = [{ id: 1, name: 'John', username: 'john_doe', email: 'john@example.com' }];

      return expectSaga(editableUserListSaga)
        .provide([
          [call(userAPI.fetchUsers), mockUsers]
        ])
        .put(fetchEditableUsersSuccess(mockUsers))
        .dispatch({ type: FETCH_EDITABLE_USERS_REQUEST })
        .run();
    });

    it('should handle fetch editable users error', () => {
      const error = new Error('Network error');

      return expectSaga(editableUserListSaga)
        .provide([
          [call(userAPI.fetchUsers), Promise.reject(error)]
        ])
        .put(fetchEditableUsersFailure('Помилка завантаження користувачів'))
        .dispatch({ type: FETCH_EDITABLE_USERS_REQUEST })
        .run();
    });
  });

  describe('updateUserEmailSaga', () => {
    it('should update user email successfully', () => {
      const payload = {
        userId: 1,
        email: 'newemail@example.com',
        originalEmail: 'oldemail@example.com'
      };
      const mockUser = { id: 1, name: 'John', email: 'newemail@example.com' };

      return expectSaga(editableUserListSaga)
        .provide([
          [call(userAPI.updateUserEmail, 1, 'newemail@example.com'), mockUser]
        ])
        .put(updateUserEmailSuccess(1, 'newemail@example.com'))
        .dispatch({ type: UPDATE_USER_EMAIL_REQUEST, payload })
        .run();
    });

    it('should handle update user email error', () => {
      const payload = {
        userId: 1,
        email: 'newemail@example.com',
        originalEmail: 'oldemail@example.com'
      };
      const error = new Error('Update failed');

      return expectSaga(editableUserListSaga)
        .provide([
          [call(userAPI.updateUserEmail, 1, 'newemail@example.com'), Promise.reject(error)]
        ])
        .put(updateUserEmailFailure(1, 'oldemail@example.com', 'Не вдалося оновити email'))
        .dispatch({ type: UPDATE_USER_EMAIL_REQUEST, payload })
        .run();
    });
  });
});
