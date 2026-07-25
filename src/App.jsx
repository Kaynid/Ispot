import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import ProductShowcase from './components/ProductShowcase';
import ProductCard from './components/ProductCard';
import AccessoryCard from './components/AccessoryCard';
import EditorialSection from './components/EditorialSection';
import FAQSection from './components/FAQSection';
import CheckoutSection from './components/CheckoutSection';
import TradeInSection from './components/TradeInSection';
import Footer from './components/Footer';
import { products, accessories } from './data/products';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      
      {/* Scroll-jacking hero animation section */}
      <HeroSection />

      {/* Editorial intro — Titanium */}
      <EditorialSection
        headline="Titanium."
        subheadline="Built Different."
        image="/images/iphone_titanium_beauty.png"
        alignment="left"
      >
        The most premium materials. The most advanced technology. Precision-engineered from aerospace-grade titanium for a design that's as strong as it is light.
      </EditorialSection>

      {/* Product Showcases — alternating left/right */}
      {products.map((product, i) => (
        <ProductShowcase key={product.id} product={product} index={i} />
      ))}

      {/* Camera editorial */}
      <EditorialSection
        headline="Capture Everything."
        subheadline=""
        image="/images/iphone_camera_closeup.png"
        alignment="right"
      >
        The most powerful camera system ever in an iPhone. 48MP Main camera with advanced computational photography. Every photo is a masterpiece.
      </EditorialSection>

      {/* Product Grid */}
      <section className="products-grid-section" id="store">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          All Models
        </motion.h2>
        <div className="products-grid">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Accessories */}
      <section className="accessories-section" id="accessories">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Accessories
        </motion.h2>
        <div className="accessories-grid">
          {accessories.map((acc, i) => (
            <AccessoryCard key={acc.id} accessory={acc} index={i} />
          ))}
        </div>
      </section>

      {/* Compare */}
      <section className="compare-section">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Compare Models
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{ overflowX: 'auto' }}
        >
          <table className="compare-table">
            <thead>
              <tr>
                <th></th>
                {products.map((p) => (
                  <th key={p.id}>{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--white)' }}>Starting Price</td>
                {products.map((p) => (
                  <td key={p.id}>R{p.price.toLocaleString()}</td>
                ))}
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--white)' }}>Display</td>
                <td>6.1" OLED</td>
                <td>6.7" OLED</td>
                <td>6.1" ProMotion</td>
                <td>6.7" ProMotion</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--white)' }}>Chip</td>
                <td>A16 Bionic</td>
                <td>A16 Bionic</td>
                <td>A17 Pro</td>
                <td>A17 Pro</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--white)' }}>Camera</td>
                <td>48MP Dual</td>
                <td>48MP Dual</td>
                <td>48MP Triple</td>
                <td>48MP Triple</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--white)' }}>Material</td>
                <td>Aluminum</td>
                <td>Aluminum</td>
                <td>Titanium</td>
                <td>Titanium</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--white)' }}>Optical Zoom</td>
                <td>2x</td>
                <td>2x</td>
                <td>3x</td>
                <td>5x</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--white)' }}>Action Button</td>
                <td>—</td>
                <td>—</td>
                <td>✓</td>
                <td>✓</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--white)' }}>USB-C</td>
                <td>USB 2</td>
                <td>USB 2</td>
                <td>USB 3</td>
                <td>USB 3</td>
              </tr>
            </tbody>
          </table>
        </motion.div>
      </section>

      {/* Trade-In */}
      <TradeInSection />

      {/* FAQ */}
      <FAQSection />

      {/* Checkout */}
      <CheckoutSection />

      {/* Footer */}
      <Footer />
    </>
  );
}
