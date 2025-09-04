import React, { useState, useEffect } from 'react';
import styles from './list.module.css';
import { getItems, updateItem, deleteItem } from '../Service/itemService';
import { useNavigate } from 'react-router-dom';

const ItemList = () => {
  const [typeFilter, setTypeFilter] = useState('');
  const [items, setItems] = useState([]);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [updateFormData, setUpdateFormData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedDeleteItem, setSelectedDeleteItem] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchItems = async () => {
      const response = await getItems();
      setItems(response.items);
      console.log('items', response);
    };
    fetchItems();
  }, []);

  // Get unique types from items for the dropdown
  const typeOptions = Array.from(new Set(items.map(item => item.type))).filter(Boolean);

  const filteredItems = typeFilter
    ? items.filter(item => item.type === typeFilter)
    : items;

  const handleDelete = (index) => {
    const item = filteredItems[index];
    setSelectedDeleteItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await deleteItem(selectedDeleteItem._id || selectedDeleteItem.id);
      setIsDeleteModalOpen(false);
      setSelectedDeleteItem(null);
      // Refresh items
      const response = await getItems();
      setItems(response.items);
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Failed to delete item.');
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setIsDeleteModalOpen(false);
    setSelectedDeleteItem(null);
  };

  const handleUpdate = (index) => {
    const item = filteredItems[index];
    setSelectedItem(item);
    setUpdateFormData({ ...item });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateFormChange = (e) => {
    const { name, value } = e.target;
    setUpdateFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await updateItem(updateFormData); // Assumes updateItem takes the full item object
      setIsUpdateModalOpen(false);
      setSelectedItem(null);
      setUpdateFormData({});
      // Refresh items
      const response = await getItems();
      setItems(response.items);
    } catch (error) {
      console.error('Error updating item:', error);
      alert('Failed to update item.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateCancel = () => {
    setIsUpdateModalOpen(false);
    setSelectedItem(null);
    setUpdateFormData({});
  };

  return (
    <div className={styles.container}>
      <div style={{ width: '100%', maxWidth: 900, display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <button className={styles.createOrderButton} onClick={() => navigate('/orderlist')}>
          Create Order
        </button>
      </div>
      <h1>Item List</h1>
      <div className={styles.tableWrapper}>
        <table>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>
                Type
                <select
                  value={typeFilter}
                  onChange={(e) => {
                    setTypeFilter(e.target.value);
                    console.log('typeFilter', e.target.value);
                  }}
                >
                  <option value="">All</option>
                  {typeOptions.map((type, idx) => (
                    <option key={idx} value={type}>{type}</option>
                  ))}
                </select>
              </th>
              <th>Wholesale Rate</th>
              <th>Retail Rate</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item, idx) => (
              <tr key={idx}>
                <td>{item.itemName}</td>
                <td>{item.type}</td>
                <td>{item.wholeSaleRate}</td>
                <td>{item.retailRate}</td>
                <td>
                  <button className={styles.update} onClick={() => handleUpdate(idx)}>
                    Update
                  </button>
                  <button className={styles.delete} onClick={() => handleDelete(idx)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredItems.length === 0 && (
              <tr>
                <td colSpan="6" className={styles.noData}>No items found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Update Modal */}
      {isUpdateModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Update Item</h2>
              <button
                className={styles.closeButton}
                onClick={handleUpdateCancel}
                disabled={submitting}
              >
                ×
              </button>
            </div>
            <form className={styles.modalBody} onSubmit={handleUpdateSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="itemName">Item Name:</label>
                <input
                  type="text"
                  id="itemName"
                  name="itemName"
                  value={updateFormData.itemName || ''}
                  onChange={handleUpdateFormChange}
                  className={styles.input}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="itemCode">Item Code:</label>
                <input
                  type="text"
                  id="itemCode"
                  name="itemCode"
                  value={updateFormData.itemCode || ''}
                  onChange={handleUpdateFormChange}
                  className={styles.input}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="type">Type:</label>
                <select
                  id="type"
                  name="type"
                  value={updateFormData.type || ''}
                  onChange={handleUpdateFormChange}
                  className={styles.input}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="grocery">Grocery</option>
                  <option value="bakery">Bakery</option>
                  <option value="veg">Veg</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="wholeSaleRate">Wholesale Rate:</label>
                <input
                  type="text"
                  id="wholeSaleRate"
                  name="wholeSaleRate"
                  value={updateFormData.wholeSaleRate || ''}
                  onChange={handleUpdateFormChange}
                  className={styles.input}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="retailRate">Retail Rate:</label>
                <input
                  type="text"
                  id="retailRate"
                  name="retailRate"
                  value={updateFormData.retailRate || ''}
                  onChange={handleUpdateFormChange}
                  className={styles.input}
                  required
                />
              </div>
              <div className={styles.modalFooter}>
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={handleUpdateCancel}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={submitting}
                >
                  {submitting ? 'Updating...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {isDeleteModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Delete Item</h2>
              <button
                className={styles.closeButton}
                onClick={handleDeleteCancel}
                disabled={deleting}
              >
                ×
              </button>
            </div>
            <div className={styles.modalBody}>
              <p>Are you sure you want to delete <strong>{selectedDeleteItem?.itemName}</strong>?</p>
            </div>
            <div className={styles.modalFooter}>
              <button
                className={styles.cancelButton}
                onClick={handleDeleteCancel}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                className={styles.submitButton}
                onClick={handleDeleteConfirm}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemList;
