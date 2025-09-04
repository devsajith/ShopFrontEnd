import React from 'react';
import styles from './landing.module.css';
import { Link } from 'react-router-dom';


const Landing = () => {
  return (
    <div className={styles.body}>
      <div className={styles.buttonContainer}>
       <Link to="/useradd"><button className={`${styles.btn} ${styles.btn1}`}>NEW CREDIT</button></Link>
        <Link to="/userlist"><button className={`${styles.btn} ${styles.btn2}`}>CREDIT LIST</button></Link>
        <Link to="/item"><button className={`${styles.btn} ${styles.btn3}`}>NEW ITEM</button></Link>
        <Link to="/itemlist"><button className={`${styles.btn} ${styles.btn4}`}>ITEM LIST</button></Link>
        <Link to="/expenses"><button className={`${styles.btn} ${styles.btn5}`}>EXPENSES</button></Link>

      </div>
    </div>
  );
};

export default Landing;
