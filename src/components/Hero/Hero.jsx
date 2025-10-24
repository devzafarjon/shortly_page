import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            More than just shorter links
          </h1>
          <p className={styles.description}>
            Build your brand's recognition and get detailed insights on how your links are performing.
          </p>
          <button className={styles.ctaButton}>
            Get Started
          </button>
        </div>
        
        <div className="hero">
          <img src="./hero.svg" alt="Hero" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
