import React from 'react'
import Banner from './Banner';
import Discount from './Discount';
import PopularProduct from './PopularProduct';
import Testimonial from './Testimonial';
import News from './News';
import Deals from './Deals';
import Service from '../Shared/Service';
import BrowseTheRange from './BrowseTheRange';
import OurProducts from './OurProducts';
import FuniroFurniture from './FuniroFurniture';
import RoomInspiration from './RoomInspiration';


const Home = () => {
  return (
    <div className="font-poppins">
      <Banner />
      <BrowseTheRange />
      <OurProducts />
      <RoomInspiration/>
    
      <FuniroFurniture />

      {/* 
      <Discount />
      <PopularProduct />
      <Service />
      <Deals />
      <Testimonial />
      <News /> */}
    </div>
  );
}

export default Home
