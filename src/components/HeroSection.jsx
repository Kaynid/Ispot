import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollSequence } from '../hooks/useScrollSequence';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef(null);
  const { canvasRef, isLoaded, loadProgress, updateFrame } = useScrollSequence();
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    if (!isLoaded || !containerRef.current) return;

    // Pin the container and scrub the canvas frames
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: '+=3000', // 3000px of scrolling for the animation
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => {
        updateFrame(self.progress);
        // Fade hero title after some scrolling
        setHeroVisible(self.progress < 0.1);
      },
    });

    return () => trigger.kill();
  }, [isLoaded, updateFrame]);

  return (
    <>
      {/* Loading Screen */}
      <div className={`loading-screen ${isLoaded ? 'loaded' : ''}`}>
        <div className="loading-logo"><span className="blue-i">i</span>Spot</div>
        <div className="loading-bar-track">
          <div className="loading-bar-fill" style={{ width: `${loadProgress}%` }} />
        </div>
        <div className="loading-percent">Loading Experience — {loadProgress}%</div>
      </div>

      {/* 
        This is the main container for the scroll sequence.
        It gets pinned by ScrollTrigger, keeping it in view while the user scrolls.
      */}
      <div ref={containerRef} className="hero-scroll-container" style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
        
        {/* Canvas for the frame sequence. Scaled up significantly to completely crop out the Gemini watermark at the edges. */}
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.15)' }} />
        
        {/* Vignette to darken edges for text readability */}
        <div 
          style={{ 
            position: 'absolute', 
            inset: 0, 
            background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5,5,5,0.7) 80%, rgba(5,5,5,1) 100%)', 
            pointerEvents: 'none' 
          }} 
        />
        <div 
          style={{ 
            position: 'absolute', 
            bottom: 0, 
            left: 0, 
            right: 0, 
            height: '250px', 
            background: 'linear-gradient(to top, rgba(5,5,5,1) 0%, transparent 100%)', 
            pointerEvents: 'none' 
          }} 
        />
        <div 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            right: 0, 
            height: '150px', 
            background: 'linear-gradient(to bottom, rgba(5,5,5,1) 0%, transparent 100%)', 
            pointerEvents: 'none' 
          }} 
        />

        {/* Hero title overlay */}
        <div className={`hero-section-overlay ${heroVisible ? '' : 'faded'}`} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', transition: 'opacity 0.5s' }}>
          <div className="hero-content-inner">
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            >
              <span className="blue-i">i</span>Spot
            </motion.h1>
          </div>

          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 0.4 } : {}}
            transition={{ duration: 1, delay: 1.5 }}
            style={{ cursor: 'pointer', zIndex: 10 }}
            onClick={() => {
              const el = document.getElementById('store');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="scroll-arrow">↓</span>
            <span>Scroll to Purchase</span>
          </motion.div>
        </div>
      </div>
    </>
  );
}
