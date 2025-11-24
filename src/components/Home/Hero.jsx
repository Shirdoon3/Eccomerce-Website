import React from 'react'
import bg from '../../assets/icons/suber2.jpg'
import cabdile from '../../assets/icons/rm.png'
const Home = () => {
  return (
  <div className="relative h-[80vh] mt-18">
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: `url(${bg})` }}>
  </div>
  <div className="absolute inset-0 bg-black/70"></div>
 

  {/* Content */}
  <div className="relative max-w-4xl mx-auto flex items-center h-full">
    <div className='flex-1'>
      <h1 className="text-5xl font-bold text-white">
        Welcome Cabdile Supermarket
      </h1>
      <p className="text-white mt-4 text-2xl">
        Your best online shop experience
      </p>
      <button className="mt-6 px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded">
        Contact Us
      </button>
    </div>
    <div className='flex-1'>
      <img src={cabdile} alt="Cabdile Supermarket" className='w-full h-[80%] object-cover ml-12' />
    </div>
  </div>
</div>

  )
}

export default Home