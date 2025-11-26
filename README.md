# 👥 User Management Application

Modern web application for user management built with React + Redux + TypeScript with professional architecture.

## 🚀 Quick Start

### Prerequisites
Make sure you have installed:
- **Node.js** (version 16+ recommended)
- **npm** or **yarn**
- **Git**

### 1. Clone Project
```bash
git clone <repository-url>
cd Display_list_user
```

### 2. Install Dependencies
```bash
npm install
```
*or if you use yarn:*
```bash
yarn install
```

### 3. Start Project
```bash
npm run dev
```

Project will start on `http://localhost:5173`

## 📋 Available Commands

```bash
# Development - start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Code linting
npm run lint

# Tests
npm test

# Tests in watch mode
npm run test:watch

# Tests with code coverage
npm run test:coverage
```

## 🏗️ Project Structure

```
src/
├── actions/           # Redux actions
├── api/              # HTTP services and API
├── components/       # React components
│   ├── List/         # User list (read-only)
│   ├── ListForEdit/  # Editable list
│   └── shared/       # Shared components
├── constants/        # Constants, types, UI strings
├── containers/       # Redux containers
├── reducers/         # Redux reducers
├── sagas/           # Redux-Saga middleware
├── selectors/       # Redux selectors
├── store/           # Redux store configuration
└── utils/           # Utility functions

tests/               # Jest + Testing Library tests
├── components/      # React component tests
├── reducers/        # Redux reducer tests
├── sagas/          # Redux-Saga tests
├── selectors/      # Selector tests
└── utils/          # Utility function tests
```

## 🔧 Technologies

### Main Stack
- **React 18** - UI framework
- **TypeScript** - type safety
- **Vite** - build tool and dev server
- **Redux Toolkit** - state management
- **Redux-Saga** - middleware for async actions
- **React Router** - routing
- **Axios** - HTTP client

### Testing
- **Jest** - testing framework
- **Testing Library** - React component testing
- **Redux-Saga-Test-Plan** - saga testing

### Code Quality
- **ESLint** - linting
- **TypeScript** - static typing

## 📱 Features

### Main User List (`/`)
- Display user list from JSONPlaceholder API
- Automatic data loading
- Loading states and error handling
- Navigation button to editable list

### Editable List (`/newlist`)
- Edit user emails
- Search by user name
- Sort by name, lastname, email
- Email validation
- Optimistic updates for better UX
- Success update notifications

## 🧪 Testing

Project has comprehensive test coverage:

```bash
# Run all tests
npm test

# Core logic tests (recommended)
npm test -- tests/reducers/ tests/selectors/ tests/utils/ tests/sagas/

# Code coverage
npm run test:coverage
```

**Test Coverage:**
- ✅ Redux reducers - 100%
- ✅ Redux selectors - 100%
- ✅ Utility functions - 100%
- ✅ Redux sagas - 100%

## 🌐 API

Project uses **JSONPlaceholder** for demo data:
- `GET /users` - user list
- `PATCH /users/:id` - update user

*Note: JSONPlaceholder doesn't persist real changes, but API returns successful response for demonstration.*

## 🎯 Architecture Features

### Redux Architecture
- **Actions** - pure actions without side effects
- **Reducers** - immutable state updates
- **Sagas** - async logic handling
- **Selectors** - data selection and computation

### Container/Presentational Pattern
- **Containers** (`index.ts`) - Redux connection
- **Components** - pure presentational components
- **Props-based** - data and callbacks through props

### Separation of Concerns
- **API layer** - isolated HTTP requests
- **Business Logic** - in reducers and selectors
- **UI Logic** - in components
- **Side Effects** - in sagas

## 🔍 Debugging

### Recommended browser extensions:
- **Redux DevTools** - for Redux state tracking
- **React Developer Tools** - for React debugging

### Useful commands:
```bash
# Verbose test output
npm test -- --verbose

# Run specific test
npm test -- UsersList.test.tsx

# Linting with auto-fix
npm run lint -- --fix
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Add tests for new functionality
4. Make sure linting passes: `npm run lint`
5. Run tests: `npm test`
6. Create Pull Request

## 📄 License

This project is created for educational purposes.

---

### 💡 Tips

- Use `npm run dev` for development
- Check tests before commits
- Redux DevTools will help track state
- Check `tests/` folder for usage examples

**Happy coding! 🎉**
