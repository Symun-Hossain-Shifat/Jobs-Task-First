import React from "react";

const Footerpage = () => {
  return (
    <section className="bg-[#dce8de] py-16 px-6 md:px-16 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/3 text-red-400 text-5xl rotate-12">
        ~
      </div>
      <div className="absolute top-10 right-10 w-24 h-24 bg-violet-500 rounded-l-full"></div>

      {/* Newsletter Content */}
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-5xl md:text-7xl font-medium leading-tight text-black">
          Subscribe to <br /> our newsletter
        </h2>

        <p className="mt-4 text-gray-700 text-sm">
          To make your stay special and even more memorable
        </p>

        <button className="mt-8 bg-black text-white px-8 py-3 rounded-full text-sm hover:bg-gray-800 transition">
          Subscribe Now
        </button>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto border-t border-gray-500/40 mt-20"></div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mt-12 text-sm">
        {/* Company */}
        <div>
          <h3 className="font-medium mb-4">Company</h3>
          <ul className="space-y-3 text-gray-700">
            <li>Home</li>
            <li>Studio</li>
            <li>Service</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="font-medium mb-4">Terms & Policies</h3>
          <ul className="space-y-3 text-gray-700">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Explore</li>
            <li>Accessibility</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-medium mb-4">Follow Us</h3>
          <ul className="space-y-3 text-gray-700">
            <li>Instagram</li>
            <li>LinkedIn</li>
            <li>Youtube</li>
            <li>Twitter</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-medium mb-4">Terms & Policies</h3>
          <div className="space-y-4 text-gray-700">
            <p>
              1498w Fulton st, STE
              <br />
              2D Chicago, IL 63867.
            </p>

            <p>(123) 456 79000</p>

            <p>info@elementum.com</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-xs text-gray-600 mt-16">
        ©2023 Elementum. All rights reserved
      </div>
    </section>
  );
};

export default Footerpage;