import React from 'react'
import useFetch from '../../hook/useFetch';
import ProductCart from '../Shared/ProductCart';
import Title from '../Shared/Title';
import { Link } from 'react-router';


const OurProducts = () => {
     const { data: ProductData, loading, error, refetch } = useFetch("products");
     const { data: category } = useFetch("category");
      const products = ProductData?.products || [];
  return (
    <div className="container mx-auto mt-20 ">
      <Title title={"Our Products"} />

      <div className="col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-2 lg:gap-3 w-[80%] mx-auto">
        {products.slice(0, 8).map((item, idx) => (
          <ProductCart key={idx} item={item} />
        ))}
      </div>
      <div className="flex items-center justify-center mt-8">
        <Link to={"/shop"}>
          <button className="btn  border-p text-lg px-8 py-3 font-semibold text-p">
            Show More
          </button>
        </Link>
      </div>
    </div>
  );
}

export default OurProducts
