import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../store';
import { UsersList, EditableUsersList } from '../components';

const MainContainer: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<UsersList />} />
          <Route path="/newlist" element={<EditableUsersList />} />
        </Routes>
      </Router>
    </Provider>
  );
};

export default MainContainer;
