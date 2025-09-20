
import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import UserList from './components/UserList.jsx'; 
import AddUserForm from './components/AddUserForm.jsx'; 
import SendEmailForm from './components/SendEmailForm.jsx'; 
import './styles/App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <h1>Управление пользователями</h1>
        <AddUserForm />
        <SendEmailForm />
        <UserList />
      </div>
    </Provider>
  );
}

export default App;
