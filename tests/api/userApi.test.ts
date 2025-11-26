import { userAPI } from '../../src/api/userApi';
import axios from 'axios';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Mock axios.create
const mockAxiosInstance = {
  get: jest.fn(),
  patch: jest.fn(),
};
mockedAxios.create.mockReturnValue(mockAxiosInstance as any);

describe('userAPI', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchUsers', () => {
    it('should fetch users successfully', async () => {
      const mockUsers = [{ id: 1, name: 'John', email: 'john@example.com' }];
      mockAxiosInstance.get.mockResolvedValue({ data: mockUsers });

      const result = await userAPI.fetchUsers();

      expect(mockAxiosInstance.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users');
      expect(result).toEqual(mockUsers);
    });

    it('should handle fetch users error', async () => {
      const errorMessage = 'Network Error';
      mockAxiosInstance.get.mockRejectedValue(new Error(errorMessage));

      await expect(userAPI.fetchUsers()).rejects.toThrow(errorMessage);
    });
  });

  describe('updateUserEmail', () => {
    it('should update user email successfully', async () => {
      const mockUser = { id: 1, name: 'John', email: 'newemail@example.com' };
      mockAxiosInstance.patch.mockResolvedValue({ data: mockUser });

      const result = await userAPI.updateUserEmail(1, 'newemail@example.com');

      expect(mockAxiosInstance.patch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/users/1',
        { email: 'newemail@example.com' }
      );
      expect(result).toEqual(mockUser);
    });

    it('should handle update user email error', async () => {
      const errorMessage = 'Update failed';
      mockAxiosInstance.patch.mockRejectedValue(new Error(errorMessage));

      await expect(userAPI.updateUserEmail(1, 'test@example.com')).rejects.toThrow(errorMessage);
    });
  });
});
