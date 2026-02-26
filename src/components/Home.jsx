import { Menu, X, PawPrint } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import shopImg1 from '../assets/spet/s3.jpg';
import shopImg2 from '../assets/spet/s1.jpg';
import shopImg3 from '../assets/spet/s2.jpg';
import petImg from '../assets/spet/p4.jpg';

export const Home = () => {
  const images = [shopImg1, shopImg2, shopImg3, petImg];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    // Set up the interval
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000); // 2000ms = 2 seconds

    // Clean up the timer when the component unmounts
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative bg-orange-50 overflow-hidden py-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
        {/* Text Content */}
        <div className="md:w-1/2 mb-12 md:mb-0">
          <h1 className="text-5xl font-bold text-gray-800 leading-tight mb-6">
            Bring Home Happiness with <span className="text-orange-600">Singh Pet Shop</span> 🐕
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            A dog is not just a pet — it’s a family member, a best friend, and a loyal companion.
            We connect loving families with healthy, playful puppies.
          </p>
          <button className="bg-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-700 transition shadow-lg shadow-orange-200">
            Browse Puppies
          </button>
        </div>

        {/* Image Slider Container */}
        <div className="md:w-1/2 flex justify-center w-full">
          <div className="relative w-full max-w-md h-[400px] flex justify-center items-center">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Happy Dog ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl transition-opacity duration-700 ease-in-out ${index === currentImage ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
              />
            ))}

            {/* Visual Indicator Dots (Optional) */}
            <div className="absolute -bottom-6 flex gap-2">
              {images.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 w-2 rounded-full transition-all ${index === currentImage ? 'bg-orange-600 w-4' : 'bg-orange-200'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-orange-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-orange-600 p-2 rounded-lg">
              <PawPrint className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold text-gray-800 tracking-tight">
              Singh <span className="text-orange-600">Pet Shop</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-orange-600 font-medium transition">Home</a>
            <a href="#" className="text-gray-600 hover:text-orange-600 font-medium transition">Puppies</a>
            <a href="#" className="text-gray-600 hover:text-orange-600 font-medium transition">Food & Health</a>
            <a href="#" className="text-gray-600 hover:text-orange-600 font-medium transition">About Us</a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-5">
            <button className="bg-orange-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-700 transition shadow-md shadow-orange-200">
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden absolute left-0 right-0 top-[73px] bg-white border-b border-orange-100 p-6 space-y-4 shadow-xl animate-in fade-in slide-in-from-top-5">
            <a href="#" className="block text-lg font-medium text-gray-700 hover:text-orange-600">Home</a>
            <a href="#" className="block text-lg font-medium text-gray-700 hover:text-orange-600">Puppies</a>
            <a href="#" className="block text-lg font-medium text-gray-700 hover:text-orange-600">Food & Health</a>
            <a href="#" className="block text-lg font-medium text-gray-700 hover:text-orange-600">About Us</a>
            <hr className="border-orange-50" />
            <button className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold">
              Contact Us
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};