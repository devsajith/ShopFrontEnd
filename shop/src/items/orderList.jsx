import React, { useState, useEffect, useRef } from 'react';
import styles from './orderList.module.css';
import { getItems } from '../Service/itemService';
import html2canvas from 'html2canvas';

const OrderList = () => {
  const [typeFilter, setTypeFilter] = useState('');
  const [items, setItems] = useState([]);
  const [orderQuantities, setOrderQuantities] = useState({}); // { [itemId]: quantity }
  const [orderSelected, setOrderSelected] = useState({}); // { [itemId]: boolean }
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const orderPreviewRef = useRef(null);

  useEffect(() => {
    const fetchItems = async () => {
      const response = await getItems();
      setItems(response.items);
    };
    fetchItems();
  }, []);

  // Get unique types from items for the dropdown
  const typeOptions = Array.from(new Set(items.map(item => item.type))).filter(Boolean);
  if (!typeOptions.includes('others')) typeOptions.push('others');

  // Filtered items for display
  const filteredItems = typeFilter
    ? items.filter(item => (typeFilter === 'others' ? !['grocery','bakery','veg'].includes(item.type) : item.type === typeFilter))
    : items;

  // Order-taking handlers
  const handleOrderQuantityChange = (itemId, value) => {
    setOrderQuantities(prev => ({ ...prev, [itemId]: value.replace(/[^0-9]/g, '') }));
  };
  const handleOrderSelect = (itemId, checked) => {
    setOrderSelected(prev => ({ ...prev, [itemId]: checked }));
  };
  const handleFinishOrder = () => {
    setIsOrderModalOpen(true);
  };
  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
  };
  const handleDownloadOrder = async () => {
    if (orderPreviewRef.current) {
      const canvas = await html2canvas(orderPreviewRef.current);
      const link = document.createElement('a');
      link.download = 'order-list.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };
  const selectedOrderItems = items.filter(item => orderSelected[item._id || item.id] && orderQuantities[item._id || item.id]);

  return (
    <div className={styles.container}>
      <h1>Take Order</h1>
      <div className={styles.orderSection}>
        <div className={styles.filterRow}>
          <label>Filter by Type: </label>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className={styles.input}
          >
            <option value="">All</option>
            {typeOptions.map((type, idx) => (
              <option key={idx} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
            ))}
          </select>
        </div>
        <table className={styles.orderTable}>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Type</th>
              <th>Select</th>
              <th>Quantity</th>
              <th>Count</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map(item => (
              <tr key={item._id || item.id} className={orderSelected[item._id || item.id] ? styles.selectedRow : ''}>
                <td>{item.itemName}</td>
                <td>{item.type}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={!!orderSelected[item._id || item.id]}
                    onChange={e => handleOrderSelect(item._id || item.id, e.target.checked)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="1"
                    className={styles.input}
                    value={orderQuantities[item._id || item.id] || ''}
                    onChange={e => handleOrderQuantityChange(item._id || item.id, e.target.value)}
                    disabled={!orderSelected[item._id || item.id]}
                  />
                </td>
                <td>kg</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          className={styles.finishButton}
          onClick={handleFinishOrder}
          disabled={selectedOrderItems.length === 0}
        >
          Finish
        </button>
      </div>

      {/* Order Preview Modal */}
      {isOrderModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Order Preview</h2>
              <button className={styles.closeButton} onClick={handleCloseOrderModal}>×</button>
            </div>
            <div className={styles.modalBody} ref={orderPreviewRef}>
              <h3>Order List</h3>
              <table className={styles.orderTable}>
                <thead>
                  <tr>
                    <th>Item Name</th>
                    <th>Quantity</th>
                    <th>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrderItems.map(item => (
                    <tr key={item._id || item.id}>
                      <td>{item.itemName}</td>
                      <td>{orderQuantities[item._id || item.id]}</td>
                      <td>kg</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.cancelButton} onClick={handleCloseOrderModal}>Cancel</button>
              <button className={styles.submitButton} onClick={handleDownloadOrder}>Download as Image</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderList;