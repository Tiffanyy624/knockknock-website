import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Placeholder from '../components/Placeholder';
import { useAccessories } from '../context/AccessoriesContext';

export default function Keychain() {
  const { keychains: keychainProducts } = useAccessories();
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12">
          <Link
            to="/category"
            className="mb-6 inline-flex items-center text-sm font-medium text-gray-500 transition-colors hover:text-black"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Categories
          </Link>
          <h1 className="font-display text-4xl font-bold tracking-tight text-gray-900">Keychains</h1>
          <div className="mt-6 h-1 w-12" style={{ backgroundColor: '#85e0e0' }} />
          <p className="mt-6 max-w-2xl leading-relaxed text-gray-500">
            Metal, enamel, and character energy—charms built for keys, bags, and everyday carry.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {keychainProducts.map((product) => (
            <Link
              key={product.id}
              to={`/category/keychain/${product.id}`}
              className="group block cursor-pointer rounded-2xl outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#85e0e0] focus-visible:ring-offset-2"
            >
              <div className="mb-4 aspect-[3/4] overflow-hidden rounded-2xl bg-gray-50 p-4 shadow-sm transition-shadow group-hover:shadow-md">
                {product.image ? (
                  <img src={product.image} alt={product.title} className="h-full w-full object-contain" />
                ) : (
                  <Placeholder text="Keychain" className="border-none bg-white" />
                )}
              </div>
              <h3 className="font-display font-bold leading-snug text-gray-900">{product.title}</h3>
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
