import React from 'react'

const AboutUs = () => {
  return (
    <div className="max-w-5xl mx-auto mt-24 px-6">
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 h-auto md:h-96">

        {/* Text Section */}
        <div className="md:w-1/2 w-full">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">About Us</h2>

          <p className="text-gray-700 text-lg leading-relaxed">
            We are a team of developers passionate about creating beautiful and
            functional websites. We work closely with our clients to understand
            their goals and build custom solutions that fit their needs.
          </p>

          <button className="bg-green-600 hover:bg-green-700 mt-5 text-white px-5 py-3 rounded-lg shadow-md transition">
            Contact Us
          </button>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 w-full">
          <img
            className="rounded-xl shadow-lg w-full object-cover"
            src="https://images.unsplash.com/photo-1540340061722-9293d5163008?w=600&auto=format&fit=crop&q=60"
            alt="about us"
          />
        </div>

      </div>
    </div>
  )
}

export default AboutUs
