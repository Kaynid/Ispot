import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function EditorialSection({ headline, subheadline, image, alignment = 'left', children }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const isRight = alignment === 'right';

  return (
    <section className={`editorial-section ${isRight ? 'align-right' : 'align-left'}`} ref={ref}>
      <motion.div
        className="editorial-text"
        initial={{ opacity: 0, x: isRight ? 60 : -60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="editorial-headline">{headline}</h2>
        {subheadline && <h3 className="editorial-subheadline">{subheadline}</h3>}
        {children && <div className="editorial-body">{children}</div>}
      </motion.div>

      {image && (
        <motion.div
          className="editorial-image-wrap"
          initial={{ opacity: 0, x: isRight ? -60 : 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <img src={image} alt={headline} loading="lazy" />
        </motion.div>
      )}
    </section>
  );
}
