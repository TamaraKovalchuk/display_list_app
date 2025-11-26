import { validateEmail, handleSortLogic } from '../../src/utils/editableUserListUtils';

const mockUsers = [
  { id: 1, name: 'John', lastName: 'Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane', lastName: 'Smith', email: 'jane@example.com' },
];

// Mock alert
global.alert = jest.fn();

describe('editableUserListUtils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('validateEmail', () => {
    it('should return false for empty email', () => {
      const result = validateEmail('', mockUsers, 1);
      
      expect(result).toBe(false);
      expect(global.alert).toHaveBeenCalledWith('Email не може бути пустим!');
    });

    it('should return false for invalid email format', () => {
      const result = validateEmail('invalid-email', mockUsers, 1);
      
      expect(result).toBe(false);
      expect(global.alert).toHaveBeenCalledWith('Невірний формат email!');
    });

    it('should return "unchanged" for same email', () => {
      const result = validateEmail('john@example.com', mockUsers, 1);
      
      expect(result).toBe('unchanged');
    });

    it('should return true for valid new email', () => {
      const result = validateEmail('newemail@example.com', mockUsers, 1);
      
      expect(result).toBe(true);
    });
  });

  describe('handleSortLogic', () => {
    const mockSetSortKey = jest.fn();
    const mockSetSortOrder = jest.fn();

    beforeEach(() => {
      mockSetSortKey.mockClear();
      mockSetSortOrder.mockClear();
    });

    it('should set new sort key and asc order', () => {
      handleSortLogic('name', null, 'asc', mockSetSortKey, mockSetSortOrder);
      
      expect(mockSetSortKey).toHaveBeenCalledWith('name');
      expect(mockSetSortOrder).toHaveBeenCalledWith('asc');
    });

    it('should toggle sort order for same key', () => {
      handleSortLogic('name', 'name', 'asc', mockSetSortKey, mockSetSortOrder);
      
      expect(mockSetSortOrder).toHaveBeenCalledWith('desc');
    });

    it('should toggle from desc to asc', () => {
      handleSortLogic('name', 'name', 'desc', mockSetSortKey, mockSetSortOrder);
      
      expect(mockSetSortOrder).toHaveBeenCalledWith('asc');
    });
  });
});
