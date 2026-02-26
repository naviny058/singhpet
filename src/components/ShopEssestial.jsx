import { Mail, Phone, MapPin, Instagram, Facebook, Heart } from "lucide-react";
import pedi from '../assets/spet/pedi.jpg'
import lush from '../assets/spet/lush.jpg'
import purepet from '../assets/spet/purepet.jpg'
import drools from '../assets/spet/drools.jpg'
import p3 from '../assets/spet/p3.jpg'

const petProducts = [
  {
    category: "Premium Nutrition",
    items: [
      { name: "Pedigree Adult Dog Food", brand: "Pedigree", tag: "Best Seller", img: pedi },
      { name: "Purepet Munchy Sticks", brand: "Purepet", tag: "Treats", img: purepet },
      { name: "Drools", brand: "Healthy Pet", tag: "Organic", img: drools },
    ]
  },
  {
    category: "Grooming & Health",
    items: [
      { name: "Lush Me Silky Shampoo", brand: "Lush Me", tag: "Grooming", img: lush },
      { name: "Reliflam Pain Relief Spray", brand: "Reliflam", tag: "Healthcare", img: p3 },
    ]
  }
];

export const ShopEssentials = () => {
  return (
    <section className="py-20 bg-orange-50/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Everything Your Pet Needs</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From top-tier nutrition like <strong>Pedigree</strong> and <strong>Purepet</strong> to trusted healthcare like
            <strong> Reliflam</strong> and <strong>Lush Me</strong> grooming products.
          </p>
        </div>

        <div className="space-y-16">
          {petProducts.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-2xl font-bold text-gray-700 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-orange-600"></span>
                {section.category}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="bg-white p-4 rounded-2xl shadow-sm border border-orange-100 flex items-center gap-4 hover:shadow-md transition">
                    <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded">
                        {item.tag}
                      </span>
                      <h4 className="font-bold text-gray-800 mt-1">{item.name}</h4>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-gray-900 font-bold">{item.price}</span>
                        <button className="text-sm font-medium text-orange-600 hover:text-orange-700">
                          + Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Brand Bar */}
        <div className="mt-20 py-8 border-t border-orange-200 flex flex-wrap justify-center items-center gap-10 opacity-60 grayscale hover:grayscale-0 transition duration-500">
          <span className="text-xl font-black text-gray-400">PEDIGREE</span>
          <span className="text-xl font-black text-gray-400">PUREPET</span>
          <span className="text-xl font-black text-gray-400">LUSH ME</span>
          <span className="text-xl font-black text-gray-400">RELIFLAM</span>
        </div>
      </div>
    </section>
  );
};


export const Footer = () => {
  return (
    <footer className="bg-white border-t border-orange-100 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Singh <span className="text-orange-600">Pet Shop</span> 🐕
            </h2>
            <p className="text-gray-500 leading-relaxed">
              Bringing joy to families since 2012. We specialize in healthy breeds and premium pet care products to ensure your best friend lives their best life.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 hover:bg-orange-600 hover:text-white transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 hover:bg-orange-600 hover:text-white transition">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6">Explore</h3>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-orange-600 transition">Available Puppies</a></li>
              <li><a href="#" className="hover:text-orange-600 transition">Dog Food & Treats</a></li>
              <li><a href="#" className="hover:text-orange-600 transition">Healthcare (Reliflam)</a></li>
              <li><a href="#" className="hover:text-orange-600 transition">Grooming (Lush Me)</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6">Visit Our Shop</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500">
                <MapPin className="text-orange-600 shrink-0" size={20} />
                <span>Purana gurudwara road, Jhumri Telaiya, Jharkhand 825409</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Phone className="text-orange-600 shrink-0" size={20} />
                <span>87891 20221</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Mail className="text-orange-600 shrink-0" size={20} />
                <span>hello@singhpetshop.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Brands */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6">Authorized Dealer</h3>
            <p className="text-sm text-gray-500 mb-4">We are proud partners of:</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded">PEDIGREE</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded">PUREPET</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded">RELIFLAM</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded">LUSH ME</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-orange-50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2026 Singh Pet Shop. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" />by <span className="font-bold text-black"><a href="https://x.com/naviny0">Navin for your furry friends </a></span>
          </p>
        </div>
      </div>
    </footer>
  );
};