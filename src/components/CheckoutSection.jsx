import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function CheckoutSection() {
  const { items, totalPrice, clearCart } = useCart();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      clearCart();
      setSubmitted(false);
    }, 3000);
  };

  if (submitted) {
    return (
      <section className="page-container" id="checkout" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#30D158" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </motion.div>
        <h2 className="page-title" style={{ marginTop: '1.5rem' }}>Order Confirmed</h2>
        <p style={{ color: 'var(--white-muted)', fontFamily: 'var(--font-secondary)' }}>Thank you for your purchase. You'll receive a confirmation email shortly.</p>
      </section>
    );
  }

  return (
    <section className="page-container" id="checkout" ref={ref}>
      <motion.h2
        className="page-title"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        Checkout
      </motion.h2>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--white-muted)', fontFamily: 'var(--font-secondary)' }}>
          <p>Your cart is empty. Add items to checkout.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="checkout-grid">
            <div>
              <h3 style={{ fontFamily: 'var(--font-primary)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Payment Method</h3>
              <div className="payment-methods">
                {['card', 'apple-pay', 'google-pay'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`payment-method ${paymentMethod === m ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod(m)}
                  >
                    {m === 'card' ? '💳 Card' : m === 'apple-pay' ? ' Pay' : 'G Pay'}
                  </button>
                ))}
              </div>

              <div className="checkout-form-group">
                <label className="checkout-label">Email</label>
                <input className="checkout-input" type="email" placeholder="your@email.com" required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="checkout-form-group">
                  <label className="checkout-label">First Name</label>
                  <input className="checkout-input" type="text" placeholder="John" required />
                </div>
                <div className="checkout-form-group">
                  <label className="checkout-label">Last Name</label>
                  <input className="checkout-input" type="text" placeholder="Doe" required />
                </div>
              </div>

              <div className="checkout-form-group">
                <label className="checkout-label">Address</label>
                <input className="checkout-input" type="text" placeholder="123 Main St" required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem' }}>
                <div className="checkout-form-group">
                  <label className="checkout-label">City</label>
                  <input className="checkout-input" type="text" placeholder="New York" required />
                </div>
                <div className="checkout-form-group">
                  <label className="checkout-label">State</label>
                  <input className="checkout-input" type="text" placeholder="NY" required />
                </div>
                <div className="checkout-form-group">
                  <label className="checkout-label">ZIP</label>
                  <input className="checkout-input" type="text" placeholder="10001" required />
                </div>
              </div>

              {paymentMethod === 'card' && (
                <>
                  <h3 style={{ fontFamily: 'var(--font-primary)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', marginTop: '2rem' }}>Card Details</h3>
                  <div className="checkout-form-group">
                    <label className="checkout-label">Card Number</label>
                    <input className="checkout-input" type="text" placeholder="4242 4242 4242 4242" required />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="checkout-form-group">
                      <label className="checkout-label">Expiry</label>
                      <input className="checkout-input" type="text" placeholder="MM/YY" required />
                    </div>
                    <div className="checkout-form-group">
                      <label className="checkout-label">CVC</label>
                      <input className="checkout-input" type="text" placeholder="123" required />
                    </div>
                  </div>
                </>
              )}

              <button className="btn-primary" type="submit" style={{ marginTop: '1.5rem' }}>
                Place Order — R{totalPrice.toLocaleString()}
              </button>
            </div>

            <div>
              <div className="checkout-summary">
                <h3>Order Summary</h3>
                {items.map((item) => (
                  <div key={`${item.id}-${item.storage}-${item.color}`} className="checkout-summary-item">
                    <span>{item.name} {item.storage && `(${item.storage})`} × {item.quantity}</span>
                    <span>R{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="checkout-summary-item">
                  <span>Shipping</span>
                  <span style={{ color: '#30D158' }}>Free</span>
                </div>
                <div className="checkout-summary-item">
                  <span>Tax</span>
                  <span>R{Math.round(totalPrice * 0.08).toLocaleString()}</span>
                </div>
                <div className="checkout-summary-total">
                  <span>Total</span>
                  <span>R{(totalPrice + Math.round(totalPrice * 0.08)).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
