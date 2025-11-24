import React from 'react'
import { Link } from 'react-router-dom'
import { BsCartPlus } from "react-icons/bs";
import { FaRegUserCircle } from "react-icons/fa";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { addToCart } from '../featurs/cartSlice';

const Header = () => {
  const { products } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  }

  return (
    
   <div className='fixed top-0 left-0 right-0 bg-white bg-opacity-60 backdrop-blur-md shadow z-10'>
     <div className='max-w-4xl mx-auto '>
    <header className='flex justify-between items-center py-4 '>
       <div>
        <h1 className='text-2xl font-bold'>My Eccomerce</h1>
       </div> 
       <nav className='flex items-center space-x-6'>
        <Link to="/"  className="
   relative text-lg ml-2 
  transition-all duration-300 
  hover:scale-105 
  hover:drop-shadow-[0_0_15px_rgba(0,255,0,0.95)]
  after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
  after:bottom-0 after:w-0 after:h-[2px]
  after:bg-gray-900 after:transition-all after:duration-300
  hover:after:w-full
  ">Home</Link>
        <Link to="/about" className=" relative text-lg ml-2 
  transition-all duration-300 
  hover:scale-105 
  hover:drop-shadow-[0_0_15px_rgba(0,255,0,0.95)]
  after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
  after:bottom-0 after:w-0 after:h-[2px]
  after:bg-gray-900 after:transition-all after:duration-300
  hover:after:w-full
  ">About</Link>
        <Link to="/contect" className=" relative text-lg ml-2 
  transition-all duration-300 
  hover:scale-105 
  hover:drop-shadow-[0_0_15px_rgba(0,255,0,0.95)]
  after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
  after:bottom-0 after:w-0 after:h-[2px]
  after:bg-gray-900 after:transition-all after:duration-300
  hover:after:w-full
  ">Contect</Link>
        <Link to="/product" className=" relative text-lg ml-2 
  transition-all duration-300 
  hover:scale-105 
  hover:drop-shadow-[0_0_15px_rgba(0,255,0,0.95)]
  after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
  after:bottom-0 after:w-0 after:h-[2px]
  after:bg-gray-900 after:transition-all after:duration-300
  hover:after:w-full
  ">Product</Link>
       </nav>

       <div className='flex items-center space-x-4'>
     <Link
      to="/cart"
      className="relative flex items-center justify-center p-2"
    >
      <BsCartPlus size={24} className="text-gray-700" />
      
        <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
         {products.reduce((total, product) => total + (product.quantity || 1), 0)}

        </span>
      
    </Link>
      
        <FaRegUserCircle size={22} className='hover:text-gray-800'/>
      
       </div>
    </header>

    </div>
   </div>
  )
}

export default Header