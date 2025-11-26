import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import UsersList from '../../src/components/List/UsersList';

// Mock the shared components
jest.mock('../../src/components/shared', () => ({
  LoadingMessage: ({ message }: { message: string }) => <div data-testid="loading">{message}</div>,
  ErrorMessage: ({ message }: { message: string }) => <div data-testid="error">{message}</div>,
}));

jest.mock('../../src/components/shared/UI', () => ({
  UsersTable: ({ userDetails }: { userDetails: any[] }) => (
    <div data-testid="users-table">{userDetails.length} users</div>
  ),
  ActionButtons: () => <div data-testid="action-buttons">Action Buttons</div>,
}));

const mockProps = {
  users: [{ id: 1, name: 'John', email: 'john@example.com' }],
  userDetails: [{ id: 1, name: 'John', email: 'john@example.com' }],
  loading: false,
  error: null,
  hasUsers: true,
  isReady: true,
  loadingMessage: 'Loading users...',
  onFetchUsers: jest.fn(),
  onFetchUserDetails: jest.fn(),
};

describe('UsersList Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render loading state', () => {
    const props = { ...mockProps, loading: true };
    
    render(
      <MemoryRouter>
        <UsersList {...props} />
      </MemoryRouter>
    );
    
    expect(screen.getByTestId('loading')).toBeInTheDocument();
    expect(screen.getByText('Loading users...')).toBeInTheDocument();
  });

  it('should render error state', () => {
    const props = { ...mockProps, error: 'Network error' };
    
    render(
      <MemoryRouter>
        <UsersList {...props} />
      </MemoryRouter>
    );
    
    expect(screen.getByTestId('error')).toBeInTheDocument();
    expect(screen.getByText('Network error')).toBeInTheDocument();
  });

  it('should render users list when loaded', () => {
    render(
      <MemoryRouter>
        <UsersList {...mockProps} />
      </MemoryRouter>
    );
    
    expect(screen.getByText('User List')).toBeInTheDocument();
    expect(screen.getByTestId('users-table')).toBeInTheDocument();
    expect(screen.getByTestId('action-buttons')).toBeInTheDocument();
  });

  it('should call onFetchUsers on mount', () => {
    render(
      <MemoryRouter>
        <UsersList {...mockProps} />
      </MemoryRouter>
    );
    
    expect(mockProps.onFetchUsers).toHaveBeenCalledTimes(1);
  });

  it('should call onFetchUserDetails when users available', () => {
    render(
      <MemoryRouter>
        <UsersList {...mockProps} />
      </MemoryRouter>
    );
    
    expect(mockProps.onFetchUserDetails).toHaveBeenCalledWith(mockProps.users);
  });
});
