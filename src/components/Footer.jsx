import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-green-800 py-16 text-white mt-16 ">
      <div className="max-w-[1170px] mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h4 className="text-lg font-medium mb-8 relative 
              before:content-[''] before:absolute before:left-0 before:-bottom-2 
              before:w-12 before:h-[2px] before:bg-green-300">
              company
            </h4>
            <ul className="space-y-3">
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">about us</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">our services</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">privacy policy</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">affiliate program</a></li>
            </ul>
          </div>

          {/* Get Help */}
          <div>
            <h4 className="text-lg font-medium mb-8 relative 
              before:content-[''] before:absolute before:left-0 before:-bottom-2 
              before:w-12 before:h-[2px] before:bg-green-300">
              get help
            </h4>
            <ul className="space-y-3">
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">FAQ</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">shipping</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">returns</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">order status</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">payment options</a></li>
            </ul>
          </div>

          {/* Online Shop */}
          <div>
            <h4 className="text-lg font-medium mb-8 relative 
              before:content-[''] before:absolute before:left-0 before:-bottom-2 
              before:w-12 before:h-[2px] before:bg-green-300">
              online shop
            </h4>
            <ul className="space-y-3">
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">watch</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">bag</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">shoes</a></li>
              <li><a className="text-green-200 hover:text-white hover:pl-2 transition" href="#">dress</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-medium mb-8 relative 
              before:content-[''] before:absolute before:left-0 before:-bottom-2 
              before:w-12 before:h-[2px] before:bg-green-300">
              follow us
            </h4>

          <div className="flex flex-wrap gap-3">

  {/* Facebook */}
  <a
    href="#"
    className="w-10 h-10 bg-white/20 flex items-center justify-center rounded-full 
    transition hover:bg-[#1877F2] hover:text-white"
  >
    <FaFacebookF size={18} />
  </a>

  {/* Twitter */}
  <a
    href="#"
    className="w-10 h-10 bg-white/20 flex items-center justify-center rounded-full 
    transition hover:bg-[#1DA1F2] hover:text-white"
  >
    <FaTwitter size={18} />
  </a>

  {/* Instagram (gradient effect optional) */}
  <a
    href="#"
    className="w-10 h-10 bg-white/20 flex items-center justify-center rounded-full 
    transition hover:bg-[#E1306C] hover:text-white"
  >
    <FaInstagram size={18} />
  </a>

  {/* LinkedIn */}
  <a
    href="#"
    className="w-10 h-10 bg-white/20 flex items-center justify-center rounded-full 
    transition hover:bg-[#0A66C2] hover:text-white"
  >
    <FaLinkedinIn size={18} />
  </a>

</div>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
