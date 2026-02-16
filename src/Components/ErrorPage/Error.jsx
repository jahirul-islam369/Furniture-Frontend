import React from 'react'
import { useNavigate } from 'react-router';


const Error = () => {
  const navigate= useNavigate();
  return (
    <div className="bg-red-200 h-screen flex items-center justify-center ">
      <div>
        <h1 className="text-5xl font-semibold ">404 page not Found</h1>
        <div className='flex justify-center items-center py-10 '>
          <button
            onClick={() => {
              navigate("/");
            }}
            className='btn'
            
          >
            {" "}
            Go Home Page
          </button>
        </div>
      </div>
    </div>
  );
}

export default Error
