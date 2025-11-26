import { userListReducer } from '../../src/reducers/userListReducer';
import { 
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_FAILURE,
  FETCH_USER_DETAILS_SUCCESS,
} from '../../src/constants';

const initialState = {
  users: [],
  userDetails: [],
  loading: false,
  error: null,
};

describe('userListReducer', () => {
  it('should return initial state', () => {
    expect(userListReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('should handle FETCH_USERS_REQUEST', () => {
    const action = { type: FETCH_USERS_REQUEST };
    const expectedState = {
      ...initialState,
      loading: true,
      error: null,
    };
    
    expect(userListReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle FETCH_USERS_SUCCESS', () => {
    const users = [{ id: 1, name: 'John', email: 'john@example.com' }];
    const action = { type: FETCH_USERS_SUCCESS, payload: users };
    const expectedState = {
      ...initialState,
      loading: false,
      users,
      error: null,
    };
    
    expect(userListReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle FETCH_USERS_FAILURE', () => {
    const error = 'Network error';
    const action = { type: FETCH_USERS_FAILURE, payload: error };
    const expectedState = {
      ...initialState,
      loading: false,
      error,
    };
    
    expect(userListReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle FETCH_USER_DETAILS_SUCCESS', () => {
    const users = [{ id: 1, name: 'John', email: 'john@example.com' }];
    const action = { type: FETCH_USER_DETAILS_SUCCESS, payload: users };
    const expectedState = {
      ...initialState,
      userDetails: [{ id: 1, name: 'John', email: 'john@example.com' }],
      error: null,
    };
    
    expect(userListReducer(initialState, action)).toEqual(expectedState);
  });
});
