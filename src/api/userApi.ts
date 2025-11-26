import axios from 'axios';
import { API_ENDPOINTS, User } from '../constants';

// Create axios instance
const api = axios.create();

// API service functions
export const userAPI = {
  fetchUsers: (): Promise<User[]> => 
    api.get(API_ENDPOINTS.USERS).then(response => response.data),

  updateUserEmail: (id: number, email: string): Promise<User> =>
    api.patch(API_ENDPOINTS.USER_BY_ID(id), { email }).then(response => response.data),
};
