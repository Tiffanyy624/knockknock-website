import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Placeholder from '../components/Placeholder';

export default function Bag() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <Link to="/category" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black transition-colors mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Categories
          </Link>
          <h1 className="text-4xl font-display font-bold tracking-tight text-gray-900">Bag</h1>
          <div className="w-12 h-1 bg-black mt-6" />
          <p className="mt-6 text-gray-500 max-w-2xl">
            Carry your essentials in our premium collection of bags. From everyday totes to stylish backpacks, find the perfect companion for your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div key={item} className="group cursor-pointer">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow bg-gray-50 p-4">
                <Placeholder text={`Bag ${item}`} className="border-none bg-white" />
              </div>
              <h3 className="font-display font-bold text-gray-900 mb-1">Classic Bag {item}</h3>
              <p className="text-sm text-gray-500 mb-2">Everyday Essential</p>
              <p className="font-bold text-lg">$89.99</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
