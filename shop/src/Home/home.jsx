import React, { useState } from 'react';
import styles from './home.module.css'; // Updated import
import { addUser } from '../Service/userService';

const Home = () => {
  const [formData, setFormData] = useState({
    userName: '',
    phone: '',
    creditStatus: '',
    oldBalance: '',
    newCredit: '',
    email: '',
    password: '',
    name: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const datas = {
    userName: formData.userName,
    phone: formData.phone,
    creditStatus: formData.creditStatus,
    oldBalance: formData.oldBalance,
    newCredit: formData.newCredit
  };

  const handleSubmit = (event) => {
    try {
      addUser(datas).then(async (response) => {
        console.log("In the add User");
        console.log(response);
      });
    } catch (error) {
      console.log("error in handle submit", error);
    }
    event.preventDefault();
    console.log('Form Submitted:', formData);

    setFormData({
      userName: '',
      phone: '',
      creditStatus: '',
      oldBalance: '',
      newCredit: '',
    });
  };

  return (
    <div className={styles.body}>
    <form onSubmit={handleSubmit} className={styles.form}> {/* Apply CSS class */}
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="userName">Name:</label>
        <input
          type="text"
          id="userName"
          name="userName"
          value={formData.userName}
          onChange={handleChange}
          className={styles.input} 
        />
      </div>
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="phone">Phone:</label>
        <input
          type="number"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={styles.input}
        />
      </div>
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="oldBalance">Old Balance:</label>
        <input
          type="text"
          id="oldBalance"
          name="oldBalance"
          value={formData.oldBalance}
          onChange={handleChange}
          className={styles.input}
        />
      </div>
      <div className={styles.formGroup}> {/* Apply CSS class */}
        <label htmlFor="newCredit">New Credit:</label>
        <input
          type="text"
          id="newCredit"
          name="newCredit"
          value={formData.newCredit}
          onChange={handleChange}
          className={styles.input} 
        />
      </div>
      <button type="submit" className={styles.button}>Submit</button> {/* Apply CSS class */}
    </form>
    </div>
  );
};

export default Home;