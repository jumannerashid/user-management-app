import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>User Manager</h1>
      </div>
      <nav>
        <ul className="sidebar-nav">
          <li>
            <NavLink to="/">Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/users">User List</NavLink>
          </li>
          <li>
            <NavLink to="/create-user">Create User</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}