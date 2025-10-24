import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useCategories } from '../../hooks';
import styles from './Header.module.css';

const Header = ({ 
  cartCount = 0, 
  onCartClick,
  searchTerm = '',
  onSearchChange,
  selectedCategory = '',
  onCategoryChange,
  sortBy = '',
  onSortChange
}) => {
  const { categories, loading: categoriesLoading } = useCategories();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <nav className={styles.nav}>
          <a href="#" className={styles.logo}>
            <span className={styles.logoIcon}>🛒</span>
            E-Shop
          </a>
          
          <div className={styles.desktopActions}>
            <div className={styles.searchContainer}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => onSearchChange?.(e.target.value)}
                className={styles.searchInput}
              />
            </div>
            
            <button 
              className={styles.cartBtn}
              onClick={onCartClick}
              aria-label={`Cart with ${cartCount} items`}
            >
              <span className={styles.cartIcon}>🛒</span>
              <span className={styles.cartText}>Cart</span>
              {cartCount > 0 && (
                <span className={styles.cartCount}>{cartCount}</span>
              )}
            </button>
          </div>

          <div className={styles.mobileActions}>
            <button 
              className={styles.searchToggle}
              onClick={toggleSearch}
              aria-label="Toggle search"
            >
              🔍
            </button>
            
            <button 
              className={styles.cartBtn}
              onClick={onCartClick}
              aria-label={`Cart with ${cartCount} items`}
            >
              <span className={styles.cartIcon}>🛒</span>
              {cartCount > 0 && (
                <span className={styles.cartCount}>{cartCount}</span>
              )}
            </button>
            
            <button 
              className={styles.menuToggle}
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles.hamburgerOpen : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Search */}
        <div className={`${styles.mobileSearch} ${isSearchOpen ? styles.mobileSearchOpen : ''}`}>
          <div className={styles.searchContainer}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className={styles.searchInput}
            />
            <button 
              className={styles.searchClose}
              onClick={toggleSearch}
              aria-label="Close search"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
      
      <div className={`${styles.filters} ${isMobileMenuOpen ? styles.filtersOpen : ''}`}>
        <div className={styles.filterContainer}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Category:</label>
            <select 
              value={selectedCategory}
              onChange={(e) => onCategoryChange?.(e.target.value)}
              className={styles.filterSelect}
              disabled={categoriesLoading}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Sort by:</label>
            <select 
              value={sortBy}
              onChange={(e) => onSortChange?.(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {
  cartCount: PropTypes.number,
  onCartClick: PropTypes.func,
  searchTerm: PropTypes.string,
  onSearchChange: PropTypes.func,
  selectedCategory: PropTypes.string,
  onCategoryChange: PropTypes.func,
  sortBy: PropTypes.string,
  onSortChange: PropTypes.func
};

export default Header;