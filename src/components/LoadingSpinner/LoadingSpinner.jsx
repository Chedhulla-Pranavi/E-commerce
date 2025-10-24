import React from 'react';
import PropTypes from 'prop-types';
import styles from './LoadingSpinner.module.css';

const LoadingSpinner = ({ size = 'medium', className = '' }) => {
  const sizeClass = size === 'large' ? styles.large : size === 'small' ? styles.small : '';
  
  return (
    <div className={`${styles.container} ${className}`}>
      <div className={`${styles.spinner} ${sizeClass}`}></div>
    </div>
  );
};

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  className: PropTypes.string
};

export default LoadingSpinner;