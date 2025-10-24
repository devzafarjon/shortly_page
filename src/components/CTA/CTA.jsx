import React from 'react';
import styles from './CTA.module.css';

const CTA = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <h2 className={styles.title}>Boost your links today</h2>
        <button className={styles.button}>Get Started</button>
      </div>
    </section>
  );
};

export default CTA;
