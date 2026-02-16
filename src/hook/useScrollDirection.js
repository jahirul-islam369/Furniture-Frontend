import { useState, useEffect, useRef } from "react";

export const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState("up");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateScrollDirection = () => {
      const scrollY = window.pageYOffset;

      // ১০ পিক্সেল স্ক্রল না হওয়া পর্যন্ত ডিরেকশন চেঞ্জ করবে না (Jittering রোধ করতে)
      if (Math.abs(scrollY - lastScrollY.current) < 10) {
        return;
      }

      const direction = scrollY > lastScrollY.current ? "down" : "up";

      if (direction !== scrollDirection && (scrollY > 100 || scrollY === 0)) {
        setScrollDirection(direction);
      }
      lastScrollY.current = scrollY > 0 ? scrollY : 0;
    };

    window.addEventListener("scroll", updateScrollDirection);
    return () => window.removeEventListener("scroll", updateScrollDirection);
  }, [scrollDirection]);

  return scrollDirection;
};
