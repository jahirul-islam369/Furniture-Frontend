import React from 'react'
import { useLocation } from 'react-router'

const PageName = () => {
    const {pathname}=useLocation();
    const newPathname = pathname.slice(1);
    
  return (
    <div className=''>
      <div className={` ${pathname.length <= 1 && "hidden"} bg-p text-white p-3 `}>
        <div className="container capitalize mx-auto flex justify-between text-white text-xl">
          <p>{newPathname || ""}</p>
          <p>Home - {newPathname}</p>
        </div>
      </div>
    </div>
  );
}

export default PageName
