import React from 'react'
import TopNav from './TopNav'
import Nav from './Nav'
import FurniroNav from './FurniroNav';
import { useScrollDirection } from '../../hook/useScrollDirection';



const Header = () => {
  const scrollDirection = useScrollDirection();

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 bg-white shadow-sm ${
        scrollDirection === "down" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <FurniroNav />
    </header>
  );
};

export default Header;

