import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EditableUsersList from './EditableUsersList';
import {
  fetchEditableUsersRequest,
  startEditEmail,
  changeEmailValue,
  cancelEditEmail,
  updateUserEmailRequest,
  setSearchText,
  setSortKey,
  setSortOrder,
  clearSort,
  clearSuccessMessage,
} from '../../actions';
import {
  selectSortedAndFilteredUsers,
  selectEditableUsersLoading,
  selectEditableUsersError,
  selectEditingEmail,
  selectUpdatingId,
  selectSuccessMessage,
  selectSearchText,
  selectSortKey,
  selectSortOrder,
} from '../../selectors';
import { LOADING_MESSAGES, SortKey, SortOrder } from '../../constants';

// mapStateToProps equivalent
const useMapStateToProps = () => ({
  users: useSelector(selectSortedAndFilteredUsers),
  loading: useSelector(selectEditableUsersLoading),
  error: useSelector(selectEditableUsersError),
  editingEmail: useSelector(selectEditingEmail),
  updatingId: useSelector(selectUpdatingId),
  successMessage: useSelector(selectSuccessMessage),
  searchText: useSelector(selectSearchText),
  sortKey: useSelector(selectSortKey),
  sortOrder: useSelector(selectSortOrder),
  loadingMessage: LOADING_MESSAGES.FETCHING_USER_DETAILS,
  updatingMessage: LOADING_MESSAGES.UPDATING_EMAIL,
});

// mapDispatchToProps equivalent
const useMapDispatchToProps = () => {
  const dispatch = useDispatch();
  
  return {
    onFetchUsers: useCallback(() => {
      dispatch(fetchEditableUsersRequest());
    }, [dispatch]),
    
    onStartEdit: useCallback((userId: number, currentEmail: string) => {
      dispatch(startEditEmail(userId, currentEmail));
    }, [dispatch]),
    
    onChangeEmailValue: useCallback((value: string) => {
      dispatch(changeEmailValue(value));
    }, [dispatch]),
    
    onCancelEdit: useCallback(() => {
      dispatch(cancelEditEmail());
    }, [dispatch]),
    
    onSaveEmail: useCallback((userId: number, emailValue: string, originalEmail: string) => {
      dispatch(updateUserEmailRequest({ userId, email: emailValue, originalEmail }));
    }, [dispatch]),
    
    onClearSuccessMessage: useCallback(() => {
      dispatch(clearSuccessMessage());
    }, [dispatch]),
    
    onSetSearchText: useCallback((text: string) => {
      dispatch(setSearchText(text));
    }, [dispatch]),
    
    onSetSortKey: useCallback((key: SortKey) => {
      dispatch(setSortKey(key));
    }, [dispatch]),
    
    onSetSortOrder: useCallback((order: SortOrder) => {
      dispatch(setSortOrder(order));
    }, [dispatch]),
    
    onClearSort: useCallback(() => {
      dispatch(clearSort());
    }, [dispatch]),
  };
};

// Container Component
const EditableUsersListContainer: React.FC = () => {
  const stateProps = useMapStateToProps();
  const dispatchProps = useMapDispatchToProps();

  return React.createElement(EditableUsersList, {
    ...stateProps,
    ...dispatchProps,
  });
};

export { EditableUsersListContainer as EditableUsersList };
