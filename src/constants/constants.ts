// API URLs
export const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
export const API_ENDPOINTS = {
  USERS: `${API_BASE_URL}/users`, // contains all data including email
  USER_BY_ID: (id: number) => `${API_BASE_URL}/users/${id}`, // for UPDATE operations
};

// UI Constants
export const LOADING_MESSAGES = {
  FETCHING_USERS: '🔄 Завантажуємо список користувачів...',
  FETCHING_USER_DETAILS: '🔄 Завантажуємо користувачів...',
  UPDATING_EMAIL: '⏳ Оновлюється...',
};

export const ERROR_MESSAGES = {
  FETCH_USERS_ERROR: 'Помилка завантаження користувачів',
  FETCH_USER_DETAILS_ERROR: 'Помилка завантаження деталей користувача',
  UPDATE_EMAIL_ERROR: 'Не вдалося оновити email',
  INVALID_EMAIL: 'Невірний формат email!',
  EMPTY_EMAIL: 'Email не може бути пустим!',
  EMAIL_NOT_FOUND: 'Email не знайдено',
  EMAIL_LOAD_ERROR: 'Помилка завантаження email',
};

// Email validation regex
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Success message auto-hide duration (ms)
export const SUCCESS_MESSAGE_DURATION = 3000;
