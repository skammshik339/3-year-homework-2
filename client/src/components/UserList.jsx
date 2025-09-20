import  { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers } from '../store/slices/usersSlice';
import cn from 'classnames';

const UserList = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <div className={cn('loading', 'loading-state')}>Загрузка пользователей...</div>;
  if (error) return <div className={cn('error', 'error-state')}>Ошибка: {error}</div>;

  return (
    <div className={cn('user-list', { 'has-users': items.length > 0 })}>
      <h2 className="user-list-title">Список пользователей</h2>
      {items.length === 0 ? (
        <p className={cn('no-users', 'empty-state')}>Пользователей нет</p>
      ) : (
        <table className={cn('users-table', { 'multiple-users': items.length > 1 })}>
          <thead>
            <tr className="table-header">
              <th className="table-header-cell">Имя</th>
              <th className="table-header-cell">Email</th>
              <th className="table-header-cell">Возраст</th>
            </tr>
          </thead>
          <tbody>
            {items.map((user, index) => (
              <tr 
                key={user._id} 
                className={cn('table-row', { 
                  'even-row': index % 2 === 0,
                  'odd-row': index % 2 !== 0,
                  'last-row': index === items.length - 1
                })}
              >
                <td className="table-cell name-cell">{user.name}</td>
                <td className="table-cell email-cell">{user.email}</td>
                <td className={cn('table-cell', 'age-cell', { 
                  'no-age': !user.age 
                })}>
                  {user.age || '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserList;