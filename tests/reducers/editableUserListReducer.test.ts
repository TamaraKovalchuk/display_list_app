import { editableUserListReducer } from '../../src/reducers/editableUserListReducer';
import { 
  FETCH_EDITABLE_USERS_SUCCESS,
  START_EDIT_EMAIL,
  CANCEL_EDIT_EMAIL,
  UPDATE_USER_EMAIL_SUCCESS,
} from '../../src/constants';

const initialState = {
  users: [],
  loading: false,
  error: null,
  editingEmail: null,
  updatingId: null,
  successMessage: null,
  searchText: '',
  sortKey: null,
  sortOrder: 'asc' as const,
};

describe('editableUserListReducer', () => {
  it('should return initial state', () => {
    expect(editableUserListReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('should handle FETCH_EDITABLE_USERS_SUCCESS', () => {
    const users = [{ id: 1, name: 'John', username: 'john_doe', email: 'john@example.com' }];
    const action = { type: FETCH_EDITABLE_USERS_SUCCESS, payload: users };
    const expectedState = {
      ...initialState,
      loading: false,
      users: [{
        id: 1,
        name: 'John',
        lastName: 'john_doe',
        email: 'john@example.com',
      }],
      error: null,
    };
    
    expect(editableUserListReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle START_EDIT_EMAIL', () => {
    const editingState = { userId: 1, value: 'john@example.com' };
    const action = { type: START_EDIT_EMAIL, payload: editingState };
    const expectedState = {
      ...initialState,
      editingEmail: editingState,
    };
    
    expect(editableUserListReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle CANCEL_EDIT_EMAIL', () => {
    const stateWithEditing = { ...initialState, editingEmail: { userId: 1, value: 'test' } };
    const action = { type: CANCEL_EDIT_EMAIL };
    const expectedState = {
      ...stateWithEditing,
      editingEmail: null,
    };
    
    expect(editableUserListReducer(stateWithEditing, action)).toEqual(expectedState);
  });

  it('should handle UPDATE_USER_EMAIL_SUCCESS', () => {
    const stateWithUser = {
      ...initialState,
      users: [{ id: 1, name: 'John', lastName: 'Doe', email: 'john@example.com' }],
    };
    const action = { type: UPDATE_USER_EMAIL_SUCCESS, payload: { userId: 1, email: 'newemail@example.com' } };
    
    const result = editableUserListReducer(stateWithUser, action);
    
    expect(result.updatingId).toBe(null);
    expect(result.successMessage).toContain('John updated email to newemail@example.com');
  });
});
