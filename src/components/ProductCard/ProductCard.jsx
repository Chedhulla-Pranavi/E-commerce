import React from 'react';
import PropTypes from 'prop-types';
import styles from './ProductCard.module.css';

const ProductCard = ({ 
  product, 
  onAddToCart, 
  onProductClick,
  loading = false 
}) => {
  if (loading) {
    return (
      <div className={`${styles.card} ${styles.loading}`}>
        <div className={styles.imageContainer}></div>
        <div className={styles.content}>
          <div className={styles.category}></div>
          <div className={styles.title}></div>
          <div className={styles.description}></div>
          <div className={styles.footer}></div>
        </div>
      </div>
    );
  }

  const {
    id,
    title,
    price,
    description,
    category,
    image,
    rating
  } = product;

  const handleCardClick = () => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }

    if (hasHalfStar) {
      stars.push('☆');
    }

    return stars.join('');
  };

  return (
    <div 
      className={styles.card} 
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleCardClick();
        }
      }}
    >
      <div className={styles.imageContainer}>
        <img 
          src={image} 
          alt={title}
          className={styles.image}
          loading="lazy"
        />
        {rating && rating.rate >= 4.5 && (
          <div className={styles.badge}>Top Rated</div>
        )}
      </div>
      
      <div className={styles.content}>
        <div className={styles.category}>{category}</div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        
        <div className={styles.footer}>
          <div className={styles.price}>{formatPrice(price)}</div>
          {rating && (
            <div className={styles.rating}>
              <span>{renderStars(rating.rate)}</span>
              <span>({rating.count})</span>
            </div>
          )}
        </div>
        
        <button 
          className={styles.addToCartBtn}
          onClick={handleAddToCart}
          aria-label={`Add ${title} to cart`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    rating: PropTypes.shape({
      rate: PropTypes.number.isRequired,
      count: PropTypes.number.isRequired
    })
  }),
  onAddToCart: PropTypes.func,
  onProductClick: PropTypes.func,
  loading: PropTypes.bool
};

export default ProductCard;