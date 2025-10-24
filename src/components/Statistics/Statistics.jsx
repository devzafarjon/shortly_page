import React from 'react';
import styles from './Statistics.module.css';

const Statistics = () => {
  return (
    <section className={styles.statistics}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Advanced Statistics</h2>
          <p className={styles.description}>
            Track how your links are performing across the web with our advanced statistics dashboard.
          </p>
        </div>

        <div className={styles.horizontalLine}></div>
        <div className={styles.verticalLine}></div>
        
        <div className={styles.cardsContainer}>
          <div className={styles.card}>
            <div className={styles.icon}>
              <img src="./icon-1.svg" alt="Icon" />
            </div>
            <h3 className={styles.cardTitle}>Brand Recognition</h3>
            <p className={styles.cardDescription}>
              Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content.
            </p>
          </div>
          
          <div className={styles.card}>
            <div className={styles.icon}>
              <img src="./icon-2.svg" alt="Icon" />
            </div>
            <h3 className={styles.cardTitle}>Detailed Records</h3>
            <p className={styles.cardDescription}>
              Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.
            </p>
          </div>
          
          <div className={styles.card}>
            <div className={styles.icon}>
              <img src="./icon-3.svg" alt="Icon" />
            </div>
            <h3 className={styles.cardTitle}>Fully Customizable</h3>
            <p className={styles.cardDescription}>
              Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.
            </p>
          </div>
        </div>
        
        <div className={styles.decoration}>
          <div className={styles.sLetter}>S</div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
