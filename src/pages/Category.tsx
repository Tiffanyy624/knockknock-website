import { Link } from 'react-router-dom';
import { Smartphone, Briefcase } from 'lucide-react';

export default function Category() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold tracking-tight text-gray-900">Categories</h1>
          <div className="w-12 h-1 bg-black mx-auto mt-6" />
          <p className="mt-6 text-gray-500">Explore our curated collections</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Phone Case Category */}
          <Link 
            to="/category/phone-case" 
            className="group relative bg-white rounded-3xl p-12 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col items-center justify-center text-center border border-gray-100"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#85e0e0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
              <Smartphone className="w-10 h-10 text-gray-700" />
            </div>
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">手机壳 (Phone Case)</h2>
            <p className="text-gray-500">Protect your device with our stylish and durable phone cases.</p>
            <div className="mt-8 px-6 py-2 rounded-full border border-gray-200 text-sm font-medium group-hover:border-black group-hover:bg-black group-hover:text-white transition-colors">
              Shop Phone Cases
            </div>
          </Link>

          {/* Bag Category */}
          <Link 
            to="/category/bag" 
            className="group relative bg-white rounded-3xl p-12 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col items-center justify-center text-center border border-gray-100"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#85e0e0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
              <Briefcase className="w-10 h-10 text-gray-700" />
            </div>
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Bag</h2>
            <p className="text-gray-500">Carry your essentials in our premium collection of bags.</p>
            <div className="mt-8 px-6 py-2 rounded-full border border-gray-200 text-sm font-medium group-hover:border-black group-hover:bg-black group-hover:text-white transition-colors">
              Shop Bags
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
