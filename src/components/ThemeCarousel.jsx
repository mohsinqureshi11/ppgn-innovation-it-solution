import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../utils/ThemeContext.jsx';

// Simple palette extractor using averaging + highlights
function extractPaletteFromImage(imgEl) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const width = (canvas.width = 64);
  const height = (canvas.height = 64);
  ctx.drawImage(imgEl, 0, 0, width, height);
  const { data } = ctx.getImageData(0, 0, width, height);

  let r = 0, g = 0, b = 0, count = 0;
  for (let i = 0; i < data.length; i += 4 * 8) { // sample every 8th pixel
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
    count++;
  }
  r = Math.round(r / count);
  g = Math.round(g / count);
  b = Math.round(b / count);

  const toHex = (n) => n.toString(16).padStart(2, '0');
  const base = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  const adjust = (c, amt) => {
    const cc = parseInt(c.slice(1), 16);
    let R = (cc >> 16) + amt;
    let G = ((cc >> 8) & 0xff) + amt;
    let B = (cc & 0xff) + amt;
    R = Math.max(0, Math.min(255, R));
    G = Math.max(0, Math.min(255, G));
    B = Math.max(0, Math.min(255, B));
    return `#${toHex(R)}${toHex(G)}${toHex(B)}`;
  };

  return {
    primary: base,
    secondary: adjust(base, -20),
    accent: adjust(base, 40),
  };
}

const slides = [
  { id: 0, type: 'logo', src: '/images/logo.png', label: 'Company Logo' },
  { id: 1, type: 'theme', src: '/images/theme.jpg', label: 'Theme Image' },
];

const ThemeCarousel = () => {
  const { setThemeFromPalette } = useTheme();
  const [index, setIndex] = useState(0);
  const imgRef = useRef(null);
  const timerRef = useRef(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 4000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleImageLoad = (e) => {
    // Disabled automatic theme changes based on images
    // const slide = slides[index];
    // if (slide.type === 'theme') {
    //   const palette = extractPaletteFromImage(e.target);
    //   setThemeFromPalette(palette);
    // }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative overflow-hidden rounded-2xl shadow-xl">
        <AnimatePresence initial={false}>
          <motion.img
            key={slides[index].id}
            ref={imgRef}
            src={slides[index].src}
            alt={slides[index].label}
            className="w-full h-64 sm:h-80 md:h-96 object-cover"
            onLoad={handleImageLoad}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-between px-4">
          <button className="btn-outline" onClick={prev}>Prev</button>
          <div className="flex gap-2">
            {slides.map((s, i) => (
              <span key={s.id} className={`w-2.5 h-2.5 rounded-full ${i===index? 'bg-primary':'bg-white/60'}`} />
            ))}
          </div>
          <button className="btn-primary" onClick={next}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default ThemeCarousel;


