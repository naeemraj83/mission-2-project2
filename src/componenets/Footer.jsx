import React from 'react';

const Footer = () => {
    return (
        <div>
            


     <footer className="fixed bottom-0 left-0 w-full bg-black text-gray-300">
      
      <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">

        {/* Logo + Description */}
        <div className="sm:col-span-2 md:col-span-1">
          <h2 className="text-white text-lg font-semibold mb-3">
            CS — Ticket System
          </h2>
          <p className="text-sm text-gray-400">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Our Mission</li>
            <li className="hover:text-white cursor-pointer">Contact Sales</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Products & Services</li>
            <li className="hover:text-white cursor-pointer">Customer Stories</li>
            <li className="hover:text-white cursor-pointer">Download Apps</li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="text-white font-semibold mb-3">Information</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-white cursor-pointer">Join Us</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-3">Social</h3>
          <ul className="space-y-2 text-sm">
            <li>𝕏 @CS Ticket</li>
            <li>in @CS Ticket</li>
            <li>f @CS Ticket</li>
            <li>✉ support@cst.com</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-gray-400 text-sm border-t border-gray-700 py-3">
        © 2025 CS — Ticket System. All rights reserved.
      </div>

    </footer>
  






        </div>
    );
};

export default Footer;