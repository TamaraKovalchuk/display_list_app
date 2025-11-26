import { 
  selectUsers, 
  selectUserDetails, 
  selectUserListLoading,
  selectIsUserListReady,
} from '../../src/selectors/userListSelectors';
import { RootState } from '../../src/constants';

const mockState: RootState = {
  userList: {
    users: [{ id: 1, name: 'John', email: 'john@example.com' }],
    userDetails: [{ id: 1, name: 'John', email: 'john@example.com' }],
    loading: false,
    error: null,
  },
  editableUserList: {
    users: [],
    loading: false,
    error: null,
    editingEmail: null,
    updatingId: null,
    successMessage: null,
    searchText: '',
    sortKey: null,
    sortOrder: 'asc',
  },
};

describe('userListSelectors', () => {
  it('selectUsers should return users array', () => {
    expect(selectUsers(mockState)).toEqual([{ id: 1, name: 'John', email: 'john@example.com' }]);
  });

  it('selectUserDetails should return userDetails array', () => {
    expect(selectUserDetails(mockState)).toEqual([{ id: 1, name: 'John', email: 'john@example.com' }]);
  });

  it('selectUserListLoading should return loading state', () => {
    expect(selectUserListLoading(mockState)).toBe(false);
  });

  it('selectIsUserListReady should return true when userDetails exist', () => {
    expect(selectIsUserListReady(mockState)).toBe(true);
  });

  it('selectIsUserListReady should return false when userDetails empty', () => {
    const emptyState = {
      ...mockState,
      userList: { ...mockState.userList, userDetails: [] },
    };
    expect(selectIsUserListReady(emptyState)).toBe(false);
  });
});
