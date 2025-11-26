import { 
  UserDetails, 
  SortKey, 
  SortOrder,
  EMAIL_REGEX, 
  ERROR_MESSAGES
} from '../constants';

// Validation utilities
export const validateEmail = (emailValue: string, users: UserDetails[], userId: number) => {
  if (!emailValue) {
    alert(ERROR_MESSAGES.EMPTY_EMAIL);
    return false;
  }

  if (!EMAIL_REGEX.test(emailValue)) {
    alert(ERROR_MESSAGES.INVALID_EMAIL);
    return false;
  }

  const originalEmail = users.find(u => u.id === userId)?.email;
  if (emailValue === originalEmail) {
    return 'unchanged';
  }

  return true;
};

// Sort handling utility
export const handleSortLogic = (
  key: SortKey, 
  currentSortKey: SortKey, 
  currentSortOrder: SortOrder,
  onSetSortKey: (key: SortKey) => void,
  onSetSortOrder: (order: SortOrder) => void
) => {
  if (currentSortKey === key) {
    onSetSortOrder(currentSortOrder === 'asc' ? 'desc' : 'asc');
  } else {
    onSetSortKey(key);
    onSetSortOrder('asc');
  }
};
