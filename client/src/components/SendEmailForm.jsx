import  { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendEmailWithUsers, clearError } from '../store/slices/usersSlice';
import cn from 'classnames';

const SendEmailForm = () => {
  const dispatch = useDispatch();
  const { emailSending, emailError } = useSelector((state) => state.users);
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(sendEmailWithUsers(email)).then(() => {
      setEmail('');
      alert('Письмо отправлено успешно!');
    });
  };

  return (
    <div className="form-container email-form">
      <h2>Отправить список пользователей по email</h2>
      <form onSubmit={handleSubmit} className="email-form">
        <div className="form-group">
          <input
            type="email"
            placeholder="Введите email для отправки"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={cn('form-input', { 'input-error': emailError })}
          />
        </div>
        <button 
          type="submit" 
          disabled={emailSending}
          className={cn('btn', 'btn-success', { 'btn-loading': emailSending })}
        >
          {emailSending ? 'Отправка...' : 'Отправить'}
        </button>
      </form>
      {emailError && <div className="error-message">{emailError}</div>}
    </div>
  );
};

export default SendEmailForm;