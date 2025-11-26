import React, { useEffect } from 'react';
import './UsersList.css';
import { UserDetails, User, UI_STRINGS } from '../../constants';
import { 
  LoadingMessage, 
  ErrorMessage, 
  UsersTable, 
  ActionButtons 
} from '../shared';

interface UsersListProps {
  // State props (mapStateToProps)
  users: User[];
  userDetails: UserDetails[];
  loading: boolean;
  error: string | null;
  hasUsers: boolean;
  isReady: boolean;
  loadingMessage: string;
  
  // Dispatch props (mapDispatchToProps)
  onFetchUsers: () => void;
  onFetchUserDetails: (users: User[]) => void;
}

const UsersList: React.FC<UsersListProps> = ({
  users,
  userDetails,
  loading,
  error,
  hasUsers,
  isReady,
  loadingMessage,
  onFetchUsers,
  onFetchUserDetails,
}) => {
  // Effects
  useEffect(() => {
    onFetchUsers();
  }, [onFetchUsers]);

  useEffect(() => {
    if (hasUsers) {
      onFetchUserDetails(users);
    }
  }, [hasUsers, users, onFetchUserDetails]);

  // Render loading state
  if (loading) {
    return (
      <LoadingMessage 
        message={loadingMessage}
        title={UI_STRINGS.USER_LIST_TITLE}
      />
    );
  }

  // Render error state
  if (error) {
    return (
      <ErrorMessage 
        message={error}
        title={UI_STRINGS.USER_LIST_TITLE}
      />
    );
  }

  return (
    <div className="users-list-container">
      <h1 className="users-list-title">{UI_STRINGS.USER_LIST_TITLE}</h1>
      <UsersTable userDetails={userDetails} isReady={isReady} />
      <ActionButtons />
    </div>
  );
};

export default UsersList;
