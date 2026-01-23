import './Dashboard.css'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getAllUsers } from '../../stores/actions/user-actions'

// selectors
const userTypeSelector = state => state.user.data.type
const usersSelector = state => state.users.data;
const usersCountSelector = state => state.users.count;

const Dashboard = () => {
  const dispatch = useDispatch();

  const userType = useSelector(userTypeSelector)
  const users = useSelector(usersSelector);
  const count = useSelector(usersCountSelector);

  const refreshUsers = async () => {
    const action = await getAllUsers({ pageSize: 20, pageNumber: 0 });
    dispatch(action);
  };

  useEffect(() => {
    if (userType === "admin") {
      refreshUsers();
    }
  }, [userType]);

  return (
    <div className='dashboard'>
      <h1>Dashboard for {userType}</h1>

      {userType === 'admin' && (
        <div>
          <button onClick={refreshUsers}>Refresh</button>
          <p>Total users: <strong>{count}</strong></p>

          <ul>
            {users.map((u) => (
              <li key={u.id}>
                <div>{u.email}</div>
                <div>{u.type}</div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {userType === 'regular' && (
        <div>
          <Link to='/projects'>Projects</Link>
        </div>
      )}
    </div>
  )
}

export default Dashboard
