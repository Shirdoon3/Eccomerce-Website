import React from 'react'
import { BiSolidCartAdd } from "react-icons/bi";
import { IoInformationCircle } from "react-icons/io5";
const List = ({ product }) => {
    
  return (
     <div key={product.id} className="p-4  transition-all duration-300 
  hover:scale-105 
  hover:drop-shadow-[0_0_15px_rgba(0,200,0,0.9)] hover:shadow hover:rounded">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-58 object-cover rounded"
      />
     
        <div>
             <h2 className=" font-semibold mt-2">{product.name}</h2>
             <div className='flex justify-between items-center'>
                <p className="text-gray-800 font-bold">${product.price}</p>
                <div className='flex space-x-2'>
                    <IoInformationCircle size={24} />
                    <BiSolidCartAdd size={24} />
                </div>
             </div>
        </div>
       
   
    </div>
  )
}

export default List