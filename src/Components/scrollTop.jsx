import { useEffect } from "react";
import { useLocation } from "react-router";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // window.scrollTo(0, 0);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;



{/* 

<section id="reviews">
  Reviews Section
</section>

js

document
  .getElementById("reviews")
  .scrollIntoView({ behavior: "smooth" });
  
  scrollIntoView() er method er maddhome specific portion e navigae kora jay
  */}
