import { combineReducers } from 'redux';
import { userListReducer } from './userListReducer';
import { editableUserListReducer } from './editableUserListReducer';
import { RootState } from '../constants';

export const rootReducer = combineReducers({
  userList: userListReducer,
  editableUserList: editableUserListReducer,
});
