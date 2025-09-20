import  { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createUser, clearError } from '../store/slices/usersSlice';
import  cn  from 'classnames';

const AddUserForm = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.users);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createUser(formData)).then(() => {
      setFormData({ name: '', email: '', age: '' });
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) {
      dispatch(clearError());
    }
  };

  return (
    <div className="form-container">
      <h2>Добавить пользователя</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Имя"
            value={formData.name}
            onChange={handleChange}
            required
            className={cn('form-input', { error: error && !formData.name })}
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className={cn('form-input', { error: error && !formData.email })}
          />
        </div>
        <div className="form-group">
          <input
            type="number"
            name="age"
            placeholder="Возраст (опционально)"
            value={formData.age}
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className={cn('btn', 'btn-primary', { loading: loading })}
        >
          {loading ? 'Добавление...' : 'Добавить'}
        </button>
      </form>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default AddUserForm;