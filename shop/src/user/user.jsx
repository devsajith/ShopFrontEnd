import React, { useState, useEffect } from 'react';
import styles from './user.module.css';
import { getUsers, updateUser } from '../Service/userService';


const User = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newCredit, setNewCredit] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [userId, setUserId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [isSettleModalOpen, setIsSettleModalOpen] = useState(false);
  const [selectedSettleUser, setSelectedSettleUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await getUsers();
        console.log("getUsers response:", response);
        setUsers(response.result);
        setError(null);
      } catch (error) {
        console.log("error in user", error);
        setError(error.message || 'Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSettle = (index) => {
    const user = users[index];
    console.log("Opening settle modal for user ID:", user._id);
    setSelectedSettleUser(user);
    setIsSettleModalOpen(true);
  };

  const handleCloseSettleModal = () => {
    setIsSettleModalOpen(false);
    setSelectedSettleUser(null);
  };

  const handleSettleSubmit = async () => {
    try {
      setSubmitting(true);
      const settleData = {
        _id: selectedSettleUser._id,
        creditStatus: 1
      };
      
      await updateUser(settleData);
      handleCloseSettleModal();
      setSuccessMessage('User settled successfully!');
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
      
      // Refresh the users data
      try {
        const response = await getUsers();
        setUsers(response.result);
      } catch (error) {
        console.error('Error refreshing users:', error);
      }
    } catch (error) {
      console.error('Error settling user:', error);
      alert('Failed to settle user. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddMore = (index) => {
    const user = users[index];
    console.log("Opening modal for user ID:", user._id);
    setUserId(user._id);
    setSelectedUser(user);
    setIsModalOpen(true);
    setNewCredit('');
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
    setNewCredit('');
  };

  const handleSubmit = async () => {
    if (!newCredit || isNaN(newCredit) || parseFloat(newCredit) <= 0) {
      alert('Please enter a valid credit amount');
      return;
    }

    try {
      setSubmitting(true);
      const updatedUser = {
        _id: userId,
        newCredit: newCredit
      };
      
              await updateUser(updatedUser);
        handleCloseModal();
        setSuccessMessage('Credit added successfully!');
        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
        
        // Refresh the users data
        try {
          const response = await getUsers();
          setUsers(response.result);
        } catch (error) {
          console.error('Error refreshing users:', error);
        }
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Failed to add credit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <h1>User List</h1>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <h1>User List</h1>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>User List</h1>
      {successMessage && (
        <div className={styles.successMessage}>
          {successMessage}
        </div>
      )}
      <div className={styles.tableWrapper}>
        <table>
          <thead>
            <tr>
              <th>User Name</th>
              <th>Phone</th>
              <th>Old Balance</th>
              <th>Last Purchase Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={idx}>
                <td>{user.userName}</td>
                <td>{user.phone}</td>
                <td>{user.oldBalance}</td>
                <td>{user.updateDate ? new Date(user.updateDate).toLocaleDateString() : 'N/A'}</td>
                <td>
                  <button className={styles.update} onClick={() => handleAddMore(idx)}>
                    Add More
                  </button>
                  <button className={styles.delete} onClick={() => handleSettle(idx)}>
                    Settle
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="5" className={styles.noData}>No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Add Credit for {selectedUser?.userName}</h2>
              <button 
                className={styles.closeButton} 
                onClick={handleCloseModal}
                disabled={submitting}
              >
                ×
              </button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label htmlFor="newCredit">New Credit Amount:</label>
                <input
                  type="number"
                  id="newCredit"
                  value={newCredit}
                  onChange={(e) => setNewCredit(e.target.value)}
                  placeholder="Enter credit amount"
                  min="0"
                  step="0.01"
                  disabled={submitting}
                />
              </div>
              <div className={styles.currentBalance}>
                <p>Current Balance: ₹{selectedUser?.oldBalance || 0}</p>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button 
                className={styles.cancelButton} 
                onClick={handleCloseModal}
                disabled={submitting}
              >
                Cancel
              </button>
              <button 
                className={styles.submitButton} 
                onClick={handleSubmit}
                disabled={submitting || !newCredit}
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settle Modal */}
      {isSettleModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Settle Balance for {selectedSettleUser?.userName}</h2>
              <button 
                className={styles.closeButton} 
                onClick={handleCloseSettleModal}
                disabled={submitting}
              >
                ×
              </button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.currentBalance}>
                <p><strong>Current Balance:</strong> ₹{selectedSettleUser?.oldBalance || 0}</p>
                <p style={{ color: '#666', fontSize: '14px', marginTop: '10px' }}>
                  Are you sure you want to settle this user's balance?
                </p>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button 
                className={styles.cancelButton} 
                onClick={handleCloseSettleModal}
                disabled={submitting}
              >
                Cancel
              </button>
              <button 
                className={styles.submitButton} 
                onClick={handleSettleSubmit}
                disabled={submitting}
              >
                {submitting ? 'Settling...' : 'Settle'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default User;
