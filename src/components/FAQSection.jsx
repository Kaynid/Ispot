import { useState } from 'react';
import { motion } from 'framer-motion';

const faqData = [
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit and debit cards, Apple Pay, Google Pay, and bank transfers. Financing options are available for qualifying purchases through our monthly payment plans.',
  },
  {
    q: 'Do you offer trade-in programs?',
    a: 'Yes! Trade in your current device and receive credit toward your new iPhone. We accept a wide range of smartphones in any condition. Visit our Trade-In section for an instant quote.',
  },
  {
    q: 'What is your return policy?',
    a: 'We offer a 14-day return policy on all products. Items must be returned in their original packaging and in new condition. Refunds are processed within 3-5 business days.',
  },
  {
    q: 'Are your products brand new?',
    a: 'All iPhones sold on iSpot are 100% brand new, factory sealed, and come with a full manufacturer warranty. We are an authorized reseller.',
  },
  {
    q: 'Do you offer AppleCare+?',
    a: 'Yes, AppleCare+ can be added to any iPhone purchase. This extends your warranty coverage and includes accidental damage protection for up to two years.',
  },
  {
    q: 'How fast is shipping?',
    a: 'Standard shipping is free and takes 3-5 business days. Express shipping (1-2 business days) is available for an additional fee. Same-day delivery is available in select areas.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq-section" id="support">
      <h2 className="section-title">Frequently Asked Questions</h2>
      {faqData.map((item, i) => (
        <motion.div
          key={i}
          className="faq-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
        >
          <button className="faq-question" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            {item.q}
            <span style={{
              transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
              fontSize: '1.25rem',
              fontWeight: 300,
              color: 'var(--white-muted)',
            }}>
              +
            </span>
          </button>
          <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
            {item.a}
          </div>
        </motion.div>
      ))}
    </section>
  );
}
