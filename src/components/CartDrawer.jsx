import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { isOpen, items, totalItems, totalPrice, closeCart, removeItem, updateQuantity } = useCart();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="cart-overlay open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
        )}
      </AnimatePresence>

      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">Your Cart ({totalItems})</h2>
          <button className="cart-close-btn" onClick={closeCart} aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.3, marginBottom: '1rem' }}>
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <p>Your cart is empty</p>
              <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', opacity: 0.5 }}>Add items to get started</p>
            </div>
          ) : (
            items.map((item, i) => (
              <motion.div
                key={`${item.id}-${item.storage}-${item.color}`}
                className="cart-item"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-variant">{item.storage} · {item.color}</div>
                  <div className="cart-item-bottom">
                    <div className="cart-item-qty">
                      <button className="qty-btn" onClick={() => updateQuantity(item, item.quantity - 1)}>−</button>
                      <span style={{ fontSize: '0.85rem', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item, item.quantity + 1)}>+</button>
                    </div>
                    <div className="cart-item-price">R{(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="promo-input-row">
              <input className="promo-input" type="text" placeholder="Promo code" />
              <button className="promo-apply-btn">Apply</button>
            </div>
            <div className="cart-total-row">
              <span className="cart-total-label">Subtotal</span>
              <span className="cart-total-price">R{totalPrice.toLocaleString()}</span>
            </div>
            <button
              className="btn-primary"
              style={{ marginTop: '0.5rem' }}
              onClick={() => {
                closeCart();
                const el = document.getElementById('checkout');
                if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 300);
              }}
            >
              Checkout
            </button>
            <button className="btn-secondary" style={{ marginTop: '0.5rem' }} onClick={closeCart}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
