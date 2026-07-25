import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function ProductShowcase({ product, index }) {
  const [selectedStorage, setSelectedStorage] = useState(product.storage[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const { addItem, openCart } = useCart();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const isRight = index % 2 !== 0;
  const totalPrice = product.price + (product.storagePrice[selectedStorage] || 0);
  const monthly = Math.round(totalPrice / 24).toLocaleString();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: totalPrice,
      storage: selectedStorage,
      color: selectedColor.name,
      image: product.cardImage,
    });
    openCart();
  };

  const handleBuyNow = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: totalPrice,
      storage: selectedStorage,
      color: selectedColor.name,
      image: product.cardImage,
    });
    const el = document.getElementById('checkout');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="product-showcase" ref={sectionRef} id={`product-${product.id}`}>
      <div className={`product-showcase-inner ${isRight ? 'align-right' : ''}`}>
        {/* Purchase Panel */}
        <motion.div
          className="purchase-panel"
          initial={{ opacity: 0, x: isRight ? 60 : -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className="purchase-panel-image">
            <img src={product.cardImage} alt={product.name} loading="lazy" />
          </div>

          <h2 className="purchase-panel-name">{product.name}</h2>
          <p className="purchase-panel-tagline">{product.tagline}</p>

          <div className="panel-section-label">Storage</div>
          <div className="storage-options">
            {product.storage.map((s) => (
              <button
                key={s}
                className={`storage-option ${selectedStorage === s ? 'selected' : ''}`}
                onClick={() => setSelectedStorage(s)}
              >
                {s} {product.storagePrice[s] > 0 ? `+R${product.storagePrice[s].toLocaleString()}` : ''}
              </button>
            ))}
          </div>

          <div className="panel-section-label">Color — {selectedColor.name}</div>
          <div className="color-options">
            {product.colors.map((c) => (
              <button
                key={c.name}
                className={`color-swatch ${selectedColor.name === c.name ? 'selected' : ''}`}
                onClick={() => setSelectedColor(c)}
                title={c.name}
              >
                <div className="color-swatch-inner" style={{ background: c.hex }} />
              </button>
            ))}
          </div>

          <div className="price-section">
            <div className="price-main">R{totalPrice.toLocaleString()}</div>
            <div className="price-monthly">or R{monthly}/mo. for 24 mo.</div>
          </div>

          <div className="stock-indicator">
            <span className={`stock-dot ${product.inStock ? 'in-stock' : 'out-of-stock'}`} />
            <span style={{ color: product.inStock ? '#30D158' : '#FF453A' }}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="purchase-buttons">
            <button className="btn-primary" onClick={handleBuyNow}>Buy Now</button>
            <button className="btn-secondary" onClick={handleAddToCart}>Add to Cart</button>
          </div>
        </motion.div>

        {/* Editorial Typography */}
        <motion.div
          className="editorial-text"
          variants={stagger}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ padding: '4rem 0' }}
        >
          <motion.h2 className="editorial-headline" variants={fadeUp}>
            {product.headline}
          </motion.h2>
          <motion.h3 className="editorial-subheadline" variants={fadeUp}>
            {product.subheadline}
          </motion.h3>
          <motion.div variants={fadeUp} style={{ marginTop: '2rem' }}>
            <img
              src={product.heroImage}
              alt={product.name}
              loading="lazy"
              style={{
                width: '100%',
                maxWidth: '600px',
                borderRadius: '20px',
                filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.5))',
              }}
            />
          </motion.div>
          <motion.div variants={fadeUp} style={{ marginTop: '3rem' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {product.features.map((f) => (
                <span
                  key={f}
                  style={{
                    padding: '0.5rem 1rem',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '100px',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-secondary)',
                    color: 'var(--white-dim)',
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div variants={fadeUp} style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: '#FFD700', fontSize: '0.9rem' }}>{'★'.repeat(Math.floor(product.rating))}</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--white-dim)' }}>{product.rating}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--white-muted)' }}>({product.reviews.toLocaleString()} reviews)</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
