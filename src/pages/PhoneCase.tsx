import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Placeholder from '../components/Placeholder';
import { useAccessories } from '../context/AccessoriesContext';

export default function PhoneCase() {
  const { phoneCases: phoneCaseProducts } = useAccessories();
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <Link to="/category" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black transition-colors mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Categories
          </Link>
          <h1 className="text-4xl font-display font-bold tracking-tight text-gray-900">Phone Cases</h1>
          <div className="w-12 h-1 mt-6" style={{ backgroundColor: '#85e0e0' }} />
          <p className="mt-6 text-gray-500 max-w-2xl leading-relaxed">
            Protect your device with slim fits and finishes designed to match the KNOCK universe.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {phoneCaseProducts.map((product) => (
            <Link
              key={product.id}
              to={`/category/phone-case/${product.id}`}
              className="group block cursor-pointer rounded-2xl outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#85e0e0] focus-visible:ring-offset-2"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow bg-gray-50 p-4">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Placeholder text={`Phone Case`} className="border-none bg-white" />
                )}
              </div>
              <h3 className="font-display font-bold text-gray-900 leading-snug">{product.title}</h3>
              <p className="mt-1 text-sm font-semibold text-stone-700">RM{product.price.toFixed(2)}</p>
              <p className="mt-1 text-sm font-medium text-[#5ecfcf] opacity-0 transition-opacity group-hover:opacity-100">
                View details →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
