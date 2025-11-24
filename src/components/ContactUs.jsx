import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div className="w-full bg-gray-100 py-16 px-6 mt-16">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8 md:p-12">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Contact Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Get in Touch
            </h3>

            <p className="text-gray-600 mb-6">
              Have questions or need help? Feel free to reach out to us anytime.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <FaPhoneAlt className="text-green-600 text-xl" />
                <p className="text-gray-700">+252 63 0000000</p>
              </div>

              <div className="flex items-start gap-4">
                <FaEnvelope className="text-green-600 text-xl" />
                <p className="text-gray-700">support@example.com</p>
              </div>

              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-green-600 text-xl" />
                <p className="text-gray-700">Hargeisa, Somaliland</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form className="space-y-5">
              <div>
                <label className="block text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-pink-600"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-pink-600"
                  placeholder="example@gmail.com"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Message</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32 focus:outline-none focus:border-pink-600"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;
