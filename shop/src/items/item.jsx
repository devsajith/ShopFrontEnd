import React, { useState } from 'react';
import styles from './item.module.css'; // Updated import
import { addItem } from '../Service/itemService';
import { useNavigate } from 'react-router-dom';
const Item = () => {
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    itemName: '',
    type: '',
    quantity: '',
    wholeSaleRate: '',
    retailRate: '',
   
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const datas = {
    itemName: formData.itemName,
    itemType: formData.type,
    quantity: formData.quantity,
    wholeSaleRate: formData.wholeSaleRate,
    retailRate: formData.retailRate
  };
  

  const handleSubmit = (event) => {
    console.log("add Item");
    try {
      addItem(datas).then(async (response) => {
        console.log("response",response);
        
        setSuccessMessage('Item added successfully!');
        setTimeout(() => {
          setSuccessMessage(''); 
          navigate('/');
        }, 1000);
        
      });
    } catch (error) {
      console.log("error in handle submit", error);
    }
    event.preventDefault();
    console.log('Form Submitted:', formData);

    setFormData({
      itemName: '',
      type: '',
      itemCode: '',
      quantity: '',
      wholeSaleRate: '',
      retailRate: '',
    });
  };

  return (
    <div className={styles.body}>
        {successMessage && (
        <div className={styles.successMessage}>
          {successMessage}
        </div>
      )}
    <form onSubmit={handleSubmit} className={styles.form}> {/* Apply CSS class */}
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="itemName">Item Name:</label>
        <input
          type="text"
          id="itemName"
          name="itemName"
          value={formData.itemName}
          onChange={handleChange}
          className={styles.input}
        />
      </div>
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="type">Type:</label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          className={styles.input}
        >
          <option value="">Select Type</option>
          <option value="grocery">Grocery</option>
          <option value="bakery">Bakery</option>
          <option value="veg">Veg</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="quantity">Quantity:</label>
        <select
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          className={styles.input}
        >
          <option value="">Select Type</option>
          <option value="kg">Kilo Gram</option>
          <option value="psc">Packet</option>
         
        </select>
      </div>
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="wholeSaleRate">Whole Sale Rate:</label>
        <input
          type="text"
          id="wholeSaleRate"
          name="wholeSaleRate"
          value={formData.wholeSaleRate}
          onChange={handleChange}
          className={styles.input}
        />
      </div>
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="retailRate">Retail Rate:</label>
        <input
          type="text"
          id="retailRate"
          name="retailRate"
          value={formData.retailRate}
          onChange={handleChange}
          className={styles.input} 
        />
      </div>
      <button type="submit" className={styles.button} disabled={!formData.itemName || !formData.type || !formData.quantity || !formData.wholeSaleRate || !formData.retailRate}>Submit</button> {/* Apply CSS class */}
    </form>
    </div>
  );
};

export default Item;