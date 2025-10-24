import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useProduct } from '../../hooks';
import styles from './ProductDetails.module.css';

const ProductDetails = ({ 
  productId, 
  onAddToCart, 
  onBack 
}) => {
  const { product, loading, error } = useProduct(productId);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading product details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <p>Error loading product: {error}</p>
          <button onClick={onBack} className={styles.backBtn}>
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Product not found</div>
      </div>
    );
  }

  const {
    title,
    price,
    description,
    category,
    image,
    rating
  } = product;

  // For demo purposes, create multiple images from the single image
  const images = [image, image, image, image];

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product, quantity);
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

  const features = [
    'Free shipping on orders over $50',
    '30-day return policy',
    '1-year warranty included',
    'Secure payment processing',
    '24/7 customer support'
  ];

  return (
    <div className={styles.container}>
      {onBack && (
        <button onClick={onBack} className={styles.backBtn}>
          ← Back to Products
        </button>
      )}
      
      <div className={styles.productDetails}>
        <div className={styles.imageSection}>
          <img 
            src={images[selectedImage]} 
            alt={title}
            className={styles.mainImage}
          />
          <div className={styles.thumbnails}>
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${title} view ${index + 1}`}
                className={`${styles.thumbnail} ${index === selectedImage ? styles.active : ''}`}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        <div className={styles.infoSection}>
          <div className={styles.breadcrumb}>
            Home / {category} / {title}
          </div>

          <h1 className={styles.title}>{title}</h1>

          {rating && (
            <div className={styles.rating}>
              <span className={styles.stars}>
                {renderStars(rating.rate)}
              </span>
              <span className={styles.ratingText}>
                {rating.rate} out of 5 ({rating.count} reviews)
              </span>
            </div>
          )}

          <div className={styles.price}>
            {formatPrice(price)}
            {/* Demo: Show original price for effect */}
            <span className={styles.originalPrice}>
              {formatPrice(price * 1.2)}
            </span>
          </div>

          <p className={styles.description}>{description}</p>

          <div className={styles.actions}>
            <div className={styles.quantitySelector}>
              <button 
                className={styles.quantityBtn}
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <input 
                type="number" 
                value={quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                className={styles.quantityInput}
                min="1"
                max="10"
              />
              <button 
                className={styles.quantityBtn}
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= 10}
              >
                +
              </button>
            </div>
            
            <button 
              className={styles.addToCartBtn}
              onClick={handleAddToCart}
            >
              Add {quantity} to Cart
            </button>
          </div>

          <div className={styles.features}>
            <h3 className={styles.featuresTitle}>What's Included</h3>
            <ul className={styles.featuresList}>
              {features.map((feature, index) => (
                <li key={index} className={styles.featureItem}>
                  <span className={styles.featureIcon}>✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

ProductDetails.propTypes = {
  productId: PropTypes.number.isRequired,
  onAddToCart: PropTypes.func,
  onBack: PropTypes.func
};

export default ProductDetails;