import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const tradeInValues = [
  { device: 'iPhone 14 Pro Max', value: 'R8000' },
  { device: 'iPhone 14 Pro', value: 'R6500' },
  { device: 'iPhone 14', value: 'R5000' },
  { device: 'iPhone 13 Pro Max', value: 'R5500' },
  { device: 'iPhone 13 Pro', value: 'R4500' },
  { device: 'iPhone 13', value: 'R3500' },
  { device: 'iPhone 12 Pro', value: 'R3000' },
  { device: 'iPhone 12', value: 'R2500' },
  { device: 'Samsung Galaxy S24', value: 'R5200' },
  { device: 'Google Pixel 8 Pro', value: 'R4200' },
];

export default function TradeInSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="page-container" id="trade-in" ref={ref} style={{ paddingTop: '6rem', paddingBottom: '4rem' }}>
      <motion.h2
        className="page-title"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        Trade-In
      </motion.h2>
      <motion.p
        style={{ fontFamily: 'var(--font-secondary)', fontSize: '1.1rem', color: 'var(--white-muted)', marginBottom: '3rem', maxWidth: '600px', lineHeight: 1.7 }}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        Trade in your current device and get credit toward your next iPhone. We accept devices in any condition.
      </motion.p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {tradeInValues.map((item, i) => (
          <motion.div
            key={item.device}
            className="info-card"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 * i }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem' }}
          >
            <span style={{ fontFamily: 'var(--font-secondary)', fontSize: '0.9rem' }}>{item.device}</span>
            <span style={{ fontFamily: 'var(--font-primary)', fontSize: '1.1rem', fontWeight: 700, color: '#30D158' }}>
              Up to {item.value}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
