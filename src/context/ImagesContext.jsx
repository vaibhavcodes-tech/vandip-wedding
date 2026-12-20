import { createContext, useContext, useEffect, useState } from 'react';

// Fast static default assets bundled by Vite
import heroArchDefault from '../assets/couple/hero-arch.jpg';
import gallery1Default from '../assets/couple/gallery-1.jpg';
import gallery2Default from '../assets/couple/gallery-2.jpg';
import gallery3Default from '../assets/couple/gallery-3.jpg';
import envelopeBgDefault from '../assets/envelope-bg.jpg';
import templeArchDefault from '../assets/temple-arch.jpg';
import ganpatiDefault from '../assets/ganpati.png';
import floralCrownDefault from '../assets/floral-crown.png';
import floralCornerDefault from '../assets/floral-corner.png';

export const DEFAULT_IMAGES = {
  'hero-arch': heroArchDefault,
  'gallery-1': gallery1Default,
  'gallery-2': gallery2Default,
  'gallery-3': gallery3Default,
  'envelope-bg': envelopeBgDefault,
  'temple-arch': templeArchDefault,
  ganpati: ganpatiDefault,
  'floral-crown': floralCrownDefault,
  'floral-corner': floralCornerDefault,
};

const ImagesContext = createContext({
  images: DEFAULT_IMAGES,
  overrides: {},
  refresh: async () => {},
});

export function ImagesProvider({ children }) {
  const [overrides, setOverrides] = useState({});

  const refresh = async () => {
    try {
      const res = await fetch('/api/images', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.images && typeof data.images === 'object') {
        setOverrides(data.images);
      }
    } catch {
      // Silently fall back to fast bundled defaults (e.g. local Vite dev)
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const merged = { ...DEFAULT_IMAGES, ...overrides };

  return (
    <ImagesContext.Provider value={{ images: merged, overrides, refresh }}>
      {children}
    </ImagesContext.Provider>
  );
}

export function useWeddingImages() {
  return useContext(ImagesContext);
}
