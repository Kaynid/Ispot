import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function AccessoryCard({ accessory, index = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const { addItem, openCart } = useCart();

  const handleAdd = () => {
    addItem({
      id: accessory.id,
      name: accessory.name,
      price: accessory.price,
      storage: '',
      color: '',
      image: accessory.image,
    });
    openCart();
  };

  return (
    <motion.div
      className="accessory-card"
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      onClick={handleAdd}
    >
      <div className="accessory-card-image">
        <img src={accessory.image} alt={accessory.name} loading="lazy" />
      </div>
      <div className="accessory-card-info">
        <h3 className="accessory-card-name">{accessory.name}</h3>
        <p className="accessory-card-price">R{accessory.price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
}
