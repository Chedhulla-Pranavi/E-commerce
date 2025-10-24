import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useProducts } from '../../hooks';
import ProductCard from '../ProductCard';
import LoadingSpinner from '../LoadingSpinner';
import styles from './ProductList.module.css';

const ProductList = ({ 
  onProductClick, 
  onAddToCart,
  searchTerm = '',
  selectedCategory = '',
  sortBy = '',
  limit = 20
}) => {
  const { products, loading, error } = useProducts(limit);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => 
        product.category === selectedCategory
      );
    }

    // Sort products
    if (sortBy) {
      filtered = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case 'price-low':
            return a.price - b.price;
          case 'price-high':
            return b.price - a.price;
          case 'rating':
            return (b.rating?.rate || 0) - (a.rating?.rate || 0);
          case 'name':
            return a.title.localeCompare(b.title);
          default:
            return 0;
        }
      });
    }

    return filtered;
  }, [products, searchTerm, selectedCategory, sortBy]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingGrid}>
          {Array(8).fill(0).map((_, index) => (
            <ProductCard key={index} loading={true} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <span className={styles.noResultsIcon}>⚠️</span>
          <p>Error loading products: {error}</p>
          <p>Please try again later.</p>
        </div>
      </div>
    );
  }

  if (filteredAndSortedProducts.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.noResults}>
          <span className={styles.noResultsIcon}>🔍</span>
          <p>No products found matching your criteria.</p>
          <p>Try adjusting your search or filters.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Featured Products</h1>
        <p className={styles.subtitle}>
          Discover our carefully curated selection of premium products, 
          designed to meet your every need with quality and style.
        </p>
      </div>

      <div className={styles.resultsInfo}>
        <span className={styles.resultCount}>
          {filteredAndSortedProducts.length} products found
        </span>
        
        <div className={styles.viewToggle}>
          <button 
            className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.active : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            ⊞
          </button>
          <button 
            className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
            onClick={() => setViewMode('list')}
            aria-label="List view"
          >
            ≡
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className={styles.grid}>
          {filteredAndSortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onProductClick}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className={styles.listView}>
          {filteredAndSortedProducts.map((product) => (
            <div 
              key={product.id}
              className={styles.listItem}
              onClick={() => onProductClick?.(product)}
            >
              <img 
                src={product.image} 
                alt={product.title}
                className={styles.listImage}
              />
              <div className={styles.listContent}>
                <h3 className={styles.listTitle}>{product.title}</h3>
                <p className={styles.listDescription}>{product.description}</p>
                <div className={styles.listFooter}>
                  <span className={styles.listPrice}>
                    {formatPrice(product.price)}
                  </span>
                  <button 
                    className={styles.addToCartBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart?.(product);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

ProductList.propTypes = {
  onProductClick: PropTypes.func,
  onAddToCart: PropTypes.func,
  searchTerm: PropTypes.string,
  selectedCategory: PropTypes.string,
  sortBy: PropTypes.string,
  limit: PropTypes.number
};

export default ProductList;