import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, index = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const { addItem, openCart } = useCart();

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      storage: product.storage[0],
      color: product.colors[0].name,
      image: product.cardImage,
    });
    openCart();
  };

  const scrollToProduct = () => {
    const el = document.getElementById(`product-${product.id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      className="product-card"
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      onClick={scrollToProduct}
    >
      <div className="product-card-image">
        <img src={product.cardImage} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card-info">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-tagline">{product.tagline}</p>
        <div className="product-card-price">
          From R{product.price.toLocaleString()}
          <span>or R{product.monthlyPrice.toLocaleString()}/mo.</span>
        </div>
        <div className="product-card-colors">
          {product.colors.map((c) => (
            <div
              key={c.name}
              className="product-card-color-dot"
              style={{ background: c.hex }}
              title={c.name}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
