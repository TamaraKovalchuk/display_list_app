import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UsersList from './UsersList';
import {
  fetchUsersRequest,
  fetchUserDetailsRequest,
} from '../../actions';
import {
  selectUserDetails,
  selectUserListLoading,
  selectUserListError,
  selectUsers,
  selectHasUsers,
  selectIsUserListReady,
} from '../../selectors';
import { LOADING_MESSAGES } from '../../constants';
import { User } from '../../constants';

// mapStateToProps equivalent
const useMapStateToProps = () => ({
  users: useSelector(selectUsers),
  userDetails: useSelector(selectUserDetails),
  loading: useSelector(selectUserListLoading),
  error: useSelector(selectUserListError),
  hasUsers: useSelector(selectHasUsers),
  isReady: useSelector(selectIsUserListReady),
  loadingMessage: LOADING_MESSAGES.FETCHING_USERS,
});

// mapDispatchToProps equivalent
const useMapDispatchToProps = () => {
  const dispatch = useDispatch();
  
  return {
    onFetchUsers: useCallback(() => {
      dispatch(fetchUsersRequest());
    }, [dispatch]),
    
    onFetchUserDetails: useCallback((users: User[]) => {
      dispatch(fetchUserDetailsRequest(users));
    }, [dispatch]),
  };
};

// Container Component
const UsersListContainer: React.FC = () => {
  const stateProps = useMapStateToProps();
  const dispatchProps = useMapDispatchToProps();

  return React.createElement(UsersList, {
    ...stateProps,
    ...dispatchProps,
  });
};

export { UsersListContainer as UsersList };
