import React from "react";
import { FaCheckCircle, FaShippingFast, FaTshirt, FaShoePrints, FaHeadset } from "react-icons/fa";
import Testimonials from "./home/Testimonials";
import hero4 from "../assets/hero4.png";

const values = [
  { icon: <FaTshirt />, title: "Curated Fashion", text: "Modern clothing pieces selected for comfort and style." },
  { icon: <FaShoePrints />, title: "Sneaker First", text: "Trending and everyday sneaker picks for all-day wear." },
  { icon: <FaShippingFast />, title: "Quick Dispatch", text: "Fast order handling so your items get delivered sooner." },
  { icon: <FaHeadset />, title: "Helpful Support", text: "Real support for sizing help, order updates, and more." },
];

const AboutUs = () => {
  return (
    <div className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">About Us</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            MACDs Fashion Store
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <img
            src={hero4}
            alt="Fashion collection"
            className="rounded-2xl shadow-xl object-cover w-full h-full min-h-[320px]"
          />
          <div>
            <p className="text-lg text-gray-600 mb-6">
              We built MACDs to make online fashion shopping simple, reliable, and exciting.
              From everyday outfits to standout sneakers, we focus on pieces you will actually wear.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our goal is straightforward: quality products, fair pricing, smooth checkout, and fast delivery.
              No complicated process, just better style choices.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-gray-700">
                <FaCheckCircle className="text-green-500 mr-3" />
                <span>Guest checkout available (no login required)</span>
              </div>
              <div className="flex items-center text-gray-700">
                <FaCheckCircle className="text-green-500 mr-3" />
                <span>Secure payment options and order confirmation</span>
              </div>
              <div className="flex items-center text-gray-700">
                <FaCheckCircle className="text-green-500 mr-3" />
                <span>Responsive support for sizing and order assistance</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => (
            <div key={value.title} className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-indigo-600 text-2xl mb-3">{value.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900">{value.title}</h3>
              <p className="text-gray-600 mt-2">{value.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <Testimonials />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
