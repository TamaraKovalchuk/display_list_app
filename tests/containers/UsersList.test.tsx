import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from '../../src/reducers';
import { UsersList } from '../../src/components/List';

// Mock the UsersList component
jest.mock('../../src/components/List/UsersList', () => {
  return function MockUsersList(props: any) {
    return (
      <div data-testid="users-list">
        <div>Loading: {props.loading.toString()}</div>
        <div>Users: {props.users.length}</div>
        <div>UserDetails: {props.userDetails.length}</div>
      </div>
    );
  };
});

describe('UsersList Container', () => {
  const createStore = (initialState?: any) => {
    return configureStore({
      reducer: rootReducer,
      preloadedState: initialState,
      middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }),
    });
  };

  it('should connect to Redux store and pass props', () => {
    const initialState = {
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
        sortOrder: 'asc' as const,
      },
    };

    const store = createStore(initialState);

    const { getByTestId, getByText } = render(
      <Provider store={store}>
        <MemoryRouter>
          <UsersList />
        </MemoryRouter>
      </Provider>
    );

    expect(getByTestId('users-list')).toBeInTheDocument();
    expect(getByText('Loading: false')).toBeInTheDocument();
    expect(getByText('Users: 1')).toBeInTheDocument();
    expect(getByText('UserDetails: 1')).toBeInTheDocument();
  });

  it('should handle loading state', () => {
    const initialState = {
      userList: {
        users: [],
        userDetails: [],
        loading: true,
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
        sortOrder: 'asc' as const,
      },
    };

    const store = createStore(initialState);

    const { getByText } = render(
      <Provider store={store}>
        <MemoryRouter>
          <UsersList />
        </MemoryRouter>
      </Provider>
    );

    expect(getByText('Loading: true')).toBeInTheDocument();
  });
});
