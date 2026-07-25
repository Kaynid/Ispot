import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <footer className="footer" ref={ref} id="contact">
      <motion.h2
        className="footer-hero-text"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        Find Your Next iPhone.
      </motion.h2>

      <div className="footer-grid">
        <div className="footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Get exclusive deals, early access to new arrivals, and trade-in offers delivered to your inbox.</p>
          <div className="newsletter-form">
            <input className="newsletter-input" type="email" placeholder="Enter your email" />
            <button className="newsletter-btn">Subscribe</button>
          </div>
        </div>

        <div className="footer-column">
          <h4>Shop</h4>
          <ul>
            <li><a onClick={() => document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' })}>All iPhones</a></li>
            <li><a onClick={() => document.getElementById('product-iphone-15-pro')?.scrollIntoView({ behavior: 'smooth' })}>iPhone 15 Pro</a></li>
            <li><a onClick={() => document.getElementById('product-iphone-15-pro-max')?.scrollIntoView({ behavior: 'smooth' })}>iPhone 15 Pro Max</a></li>
            <li><a onClick={() => document.getElementById('accessories')?.scrollIntoView({ behavior: 'smooth' })}>Accessories</a></li>
            <li><a href="#trade-in" onClick={(e) => { e.preventDefault(); document.getElementById('trade-in')?.scrollIntoView({ behavior: 'smooth' }); }}>Trade-In</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <ul>
            <li><a onClick={() => document.getElementById('support')?.scrollIntoView({ behavior: 'smooth' })}>FAQ</a></li>
            <li><a onClick={() => document.getElementById('support')?.scrollIntoView({ behavior: 'smooth' })}>Warranty</a></li>
            <li><a onClick={() => document.getElementById('support')?.scrollIntoView({ behavior: 'smooth' })}>Returns</a></li>
            <li><a onClick={() => document.getElementById('support')?.scrollIntoView({ behavior: 'smooth' })}>Shipping</a></li>
            <li><a onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">© {new Date().getFullYear()} iSpot. All rights reserved. Not affiliated with Apple Inc.</span>
        <div className="footer-socials">
          <a href="#" aria-label="Twitter">𝕏</a>
          <a href="#" aria-label="Instagram">◎</a>
          <a href="#" aria-label="YouTube">▶</a>
          <a href="#" aria-label="TikTok">♪</a>
        </div>
      </div>
    </footer>
  );
}
