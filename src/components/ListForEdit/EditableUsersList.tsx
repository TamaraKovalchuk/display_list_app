import React, { useEffect } from 'react';
import './EditableUsersList.css';
import { 
  UserDetails, 
  EditingState, 
  SortKey, 
  SortOrder,
  UI_STRINGS 
} from '../../constants';
import { 
  validateEmail,
  handleSortLogic
} from '../../utils';
import { 
  LoadingMessage, 
  ErrorMessage,
  SearchSection,
  SortSection,
  EditableUsersTable,
  BackButton
} from '../shared';

interface EditableUsersListProps {
  // State props (mapStateToProps)
  users: UserDetails[];
  loading: boolean;
  error: string | null;
  editingEmail: EditingState | null;
  updatingId: number | null;
  successMessage: string | null;
  searchText: string;
  sortKey: SortKey;
  sortOrder: SortOrder;
  loadingMessage: string;
  updatingMessage: string;
  
  // Dispatch props (mapDispatchToProps)
  onFetchUsers: () => void;
  onStartEdit: (userId: number, currentEmail: string) => void;
  onChangeEmailValue: (value: string) => void;
  onCancelEdit: () => void;
  onSaveEmail: (userId: number, emailValue: string, originalEmail: string) => void;
  onClearSuccessMessage: () => void;
  onSetSearchText: (text: string) => void;
  onSetSortKey: (key: SortKey) => void;
  onSetSortOrder: (order: SortOrder) => void;
  onClearSort: () => void;
}

const EditableUsersList: React.FC<EditableUsersListProps> = ({
  users,
  loading,
  error,
  editingEmail,
  updatingId,
  successMessage,
  searchText,
  sortKey,
  sortOrder,
  loadingMessage,
  updatingMessage,
  onFetchUsers,
  onStartEdit,
  onChangeEmailValue,
  onCancelEdit,
  onSaveEmail,
  onClearSuccessMessage,
  onSetSearchText,
  onSetSortKey,
  onSetSortOrder,
  onClearSort,
}) => {
  // Effects
  useEffect(() => {
    onFetchUsers();
  }, [onFetchUsers]);

  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => onClearSuccessMessage(), 3000);
    return () => clearTimeout(timer);
  }, [successMessage, onClearSuccessMessage]);

  // Handlers
  const handleSave = (userId: number) => {
    if (!editingEmail || editingEmail.userId !== userId) return;

    const emailValue = editingEmail.value.trim();
    
    // Use validation utility
    const validationResult = validateEmail(emailValue, users, userId);
    if (validationResult === false) return;
    if (validationResult === 'unchanged') {
      onCancelEdit();
      return;
    }

    const originalEmail = users.find(u => u.id === userId)?.email || '';
    onSaveEmail(userId, emailValue, originalEmail);
  };

  const handleSort = (key: SortKey) => {
    handleSortLogic(key, sortKey, sortOrder, onSetSortKey, onSetSortOrder);
  };

  const handleClearSearch = () => {
    onSetSearchText('');
  };

  // Render loading state
  if (loading) {
    return (
      <LoadingMessage 
        message={loadingMessage}
        className="loading-container--simple"
      />
    );
  }

  // Render error state
  if (error) {
    return (
      <ErrorMessage 
        message={error}
        className="error-container--simple"
      />
    );
  }

  return (
    <div className="user-list-container">
      <h1>{UI_STRINGS.USERS_TABLE_TITLE}</h1>
      {successMessage && <div className="success-message">✅ {successMessage}</div>}

      {/* Панель фільтрів та сортування */}
      <div className="controls-panel">
        <SearchSection 
          searchText={searchText}
          onSetSearchText={onSetSearchText}
          onClearSearch={handleClearSearch}
        />
        <SortSection 
          sortKey={sortKey}
          sortOrder={sortOrder}
          onSort={handleSort}
          onClearSort={onClearSort}
        />
      </div>

      <EditableUsersTable 
        users={users}
        editingEmail={editingEmail}
        updatingId={updatingId}
        updatingMessage={updatingMessage}
        onChangeEmailValue={onChangeEmailValue}
        onStartEdit={onStartEdit}
        onCancelEdit={onCancelEdit}
        onSave={handleSave}
      />

      <BackButton />
    </div>
  );
};

export default EditableUsersList;
