import React from 'react';
import { useDispatch } from 'react-redux';
import { setSelectedProduct } from '../../featurs/productSlice.js';
import { IoInformationCircle } from 'react-icons/io5';
import { BiSolidCartAdd } from 'react-icons/bi';
import { handleModal } from '../../featurs/modelSlice.js';
import { addToCart } from '../../featurs/cartSlice.js';
import SkeletonProduct from './SkeletonProduct.jsx';

const Product = ({ products }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const showInfo = () => {
    dispatch(setSelectedProduct(products));
    dispatch(handleModal());
  };

  // if (!products) {
  //   return <SkeletonProduct />; // Loading placeholder
  // }

  return (
    <div key={products.id} className="hover:shadow-md hover:rounded-md transition duration-300">
      <img
        src={products.image}
        alt={products.name}
        className="w-full h-58 object-cover rounded"
      />

      <div className="p-4">
        <h2 className="font-semibold mt-2">{products.name}</h2>
        <div className="flex justify-between items-center mt-2">
          <p className="text-gray-800 font-bold">${products.price}</p>
          <div className="flex space-x-2 text-green-700">
            <IoInformationCircle
              size={24}
              className="cursor-pointer hover:text-green-900"
              onClick={showInfo}
            />
            <BiSolidCartAdd
              size={24}
              className="cursor-pointer hover:text-green-900"
              onClick={() => handleAddToCart(products)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;