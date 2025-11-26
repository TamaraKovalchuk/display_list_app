# Tests

This directory contains comprehensive test suite for the User Management Application using Jest and Testing Library.

## Test Structure

```
tests/
├── setup.ts                    # Test setup and global mocks
├── api/                       # API service tests
│   └── userApi.test.ts
├── components/                # React component tests  
│   ├── ErrorMessage.test.tsx
│   ├── LoadingMessage.test.tsx
│   └── UsersList.test.tsx
├── containers/                # Container component tests
│   └── UsersList.test.tsx
├── reducers/                  # Redux reducer tests
│   ├── editableUserListReducer.test.ts
│   └── userListReducer.test.ts
├── sagas/                     # Redux-Saga tests
│   ├── editableUserListSagas.test.ts
│   └── userListSagas.test.ts
├── selectors/                 # Redux selector tests
│   └── userListSelectors.test.ts
└── utils/                     # Utility function tests
    └── editableUserListUtils.test.ts
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Test Coverage

The tests cover:
- ✅ **Redux Reducers** - State mutations and action handling
- ✅ **Redux Selectors** - State selection logic
- ✅ **Redux Sagas** - Async flow and API calls
- ✅ **API Services** - HTTP requests and responses
- ✅ **Utility Functions** - Pure functions and validation
- ✅ **React Components** - Rendering and props
- ✅ **Container Components** - Redux connection

## Test Technologies

- **Jest** - Testing framework
- **@testing-library/react** - React component testing
- **redux-saga-test-plan** - Saga testing utilities
- **@testing-library/jest-dom** - DOM matchers

## Example Test Commands

```bash
# Run specific test file
npm test userListReducer.test.ts

# Run tests matching pattern
npm test -- --testNamePattern="should handle"

# Run tests with verbose output
npm test -- --verbose
```
