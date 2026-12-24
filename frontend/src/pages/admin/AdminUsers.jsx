import React, { useState, useEffect } from 'react';
import { Users, Shield, User, Search } from 'lucide-react';
import { fetchAllUsersApi } from '../../services/api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await fetchAllUsersApi();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = users.filter((u) => {
    return (
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="admin-users-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">REGISTERED CUSTOMERS & USERS</h1>
          <p className="admin-page-subtitle">View all registered shopper and administrator accounts</p>
        </div>
        <button type="button" onClick={loadUsers} className="btn btn-secondary btn-sm">
          Refresh List
        </button>
      </div>

      <div className="admin-filter-bar card">
        <div className="admin-search-wrap">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
          />
        </div>
      </div>

      <div className="card">
        {loading ? (
          <div className="loading-spinner-box">
            <div className="spinner"></div>
            <p>Loading user directory...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="empty-state-card">
            <p>No users found matching your search.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email Address</th>
                  <th>Role</th>
                  <th>Registered On</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u._id}>
                    <td>
                      <div className="user-table-cell">
                        <div className="user-avatar-circle">
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <strong>{u.name}</strong>
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td>
                      {u.role === 'admin' ? (
                        <span className="badge" style={{ backgroundColor: 'rgba(201, 169, 110, 0.16)', color: 'var(--accent-light)', border: '1px solid var(--border-accent)' }}>
                          <Shield size={12} style={{ marginRight: '4px' }} /> Administrator
                        </span>
                      ) : (
                        <span className="badge" style={{ backgroundColor: 'rgba(59, 130, 246, 0.15)', color: 'var(--info)' }}>
                          <User size={12} style={{ marginRight: '4px' }} /> Customer
                        </span>
                      )}
                    </td>
                    <td>
                      {new Date(u.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
