import React, { useState, useEffect } from 'react';
import menuService from '../services/menuService';
import '../styles/Menu.css';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [cart, setCart] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const categories = [
    'All',
    'Starter',
    'Main Course',
    'Sweets',
    'Drinks',
    'Desserts',
    'Beverages',
  ];

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await menuService.getAllItems();
      setMenuItems(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load menu items');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const availableItems = filteredItems.filter((item) => item.isAvailable);

  const handleAddToCart = (item) => {
    const existingItem = cart.find((cartItem) => cartItem._id === item._id);
    
    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem._id === item._id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { ...item, quantity }]);
    }
    
    setSelectedItem(null);
    setQuantity(1);
    alert('Item added to cart!');
  };

  const handleRemoveFromCart = (itemId) => {
    setCart(cart.filter((item) => item._id !== itemId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div className="menu-app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="restaurant-name">🍛 Hindustani Dhaba</h1>
          <p className="tagline">Experience Authentic Indian Cuisine</p>
        </div>
        <div className="cart-icon">
          <span className="cart-count">{cart.length}</span>
          🛒
        </div>
      </header>

      {/* Main Content */}
      <div className="container">
        <div className="menu-intro">
          <h2>Our Menu</h2>
          <p>Explore our delicious selection of traditional and modern Indian dishes</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {/* Category Filter */}
        <div className="category-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="content-wrapper">
          {/* Menu Grid */}
          <div className="menu-section">
            {loading ? (
              <div className="loading">Loading menu items...</div>
            ) : availableItems.length === 0 ? (
              <div className="empty-state">
                <p>No items available in this category</p>
              </div>
            ) : (
              <div className="menu-grid">
                {availableItems.map((item) => (
                  <div
                    key={item._id}
                    className="menu-card"
                    onClick={() => setSelectedItem(item)}
                  >
                    {item.image && (
                      <div className="card-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                    )}
                    <div className="card-body">
                      <div className="card-header">
                        <h3>{item.name}</h3>
                        <span className="veg">{item.vegetarian ? '🌿' : '🍖'}</span>
                      </div>
                      <p className="description">{item.description}</p>
                      <div className="card-footer">
                        <span className="price">₹{item.price.toFixed(2)}</span>
                        <button className="btn-quick-view">Quick View</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Sidebar */}
          <div className="cart-sidebar">
            <div className="cart-header">
              <h3>🛒 Your Cart</h3>
              {cart.length > 0 && (
                <button
                  className="btn-clear-cart"
                  onClick={() => setCart([])}
                >
                  Clear
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty</p>
                <p className="empty-cart-hint">Select items to add</p>
              </div>
            ) : (
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item._id} className="cart-item">
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <p className="item-price">₹{item.price.toFixed(2)}</p>
                    </div>
                    <div className="item-controls">
                      <span className="quantity">x{item.quantity}</span>
                      <button
                        className="btn-remove"
                        onClick={() => handleRemoveFromCart(item._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                <div className="cart-summary">
                  
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>₹{(getTotalPrice() * 1).toFixed(2)}</span>
                  </div>
                </div>

                {/* <button className="btn-checkout">
                  Place Order
                </button> */}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedItem(null)}>×</button>

            {selectedItem.image && (
              <img src={selectedItem.image} alt={selectedItem.name} className="modal-image" />
            )}

            <div className="modal-body">
              <h2>{selectedItem.name}</h2>

              <div className="modal-badges">
                <span className="veg-large">{selectedItem.vegetarian ? '🌿 Vegetarian' : '🍖 Non-Veg'}</span>
                <span className="spice-large">
                  {selectedItem.spiceLevel === 'Mild' && '🌶️ Mild'}
                  {selectedItem.spiceLevel === 'Medium' && '🌶️🌶️ Medium'}
                  {selectedItem.spiceLevel === 'Spicy' && '🌶️🌶️🌶️ Spicy'}
                </span>
              </div>

              <p className="modal-description">{selectedItem.description}</p>

              <div className="modal-price">
                <span className="price-label">Price:</span>
                <span className="price-value">₹{selectedItem.price.toFixed(2)}</span>
              </div>

              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="qty-controls">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                  <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>

              <button className="btn-add-cart" onClick={() => handleAddToCart(selectedItem)}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Hindustani Dhaba</h4>
            <p>Authentic Indian Restaurant</p>
          </div>
          <div className="footer-section">
            <h4>Hours</h4>
            <p>Mon - Sun: 11:00 AM - 11:00 PM</p>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📞 +1 (555) 123-4567</p>
            <p>📧 info@hindustanidhaba.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Hindustani Dhaba. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Menu;
