import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronDown } from 'lucide-react';
import { useStore } from '../store/useStore';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const COUNTRIES = [
  { code: 'MY', name: 'Malaysia', flag: 'https://flagcdn.com/w20/my.png' },
  { code: 'SG', name: 'Singapore', flag: 'https://flagcdn.com/w20/sg.png' },
  { code: 'ID', name: 'Indonesia', flag: 'https://flagcdn.com/w20/id.png' },
  { code: 'TH', name: 'Thailand', flag: 'https://flagcdn.com/w20/th.png' },
  { code: 'CN', name: 'China', flag: 'https://flagcdn.com/w20/cn.png' },
  { code: 'US', name: 'United States', flag: 'https://flagcdn.com/w20/us.png' },
];

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [inputValue, setInputValue] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  
  const login = useStore((state) => state.login);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Mock login/signup
    login({
      name: 'Tiffany Yew',
      email: inputValue.includes('@') ? inputValue : '',
      phone: !inputValue.includes('@') ? inputValue : '',
      gender: 'Female',
      address: '',
      country: selectedCountry.name,
    });
    
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-[480px] bg-white rounded-3xl shadow-2xl overflow-visible"
        >
          <button
            onClick={onClose}
            className="absolute right-6 top-6 text-gray-400 hover:text-black transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="p-10 pt-12">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-display font-bold text-black mb-3 tracking-tight">Welcome</h2>
              <p className="text-black font-semibold text-lg">Sign up or log in to continue</p>
            </div>

            {/* Toggle Switch */}
            <div className="bg-[#f0f0f0] p-1.5 rounded-full flex mb-10 relative max-w-[280px] mx-auto">
              <div 
                className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-white rounded-full shadow-sm transition-transform duration-300 ease-out ${
                  activeTab === 'login' ? 'translate-x-[calc(100%+6px)]' : 'translate-x-0'
                }`}
              />
              <button
                onClick={() => setActiveTab('signup')}
                className={`flex-1 py-2.5 text-base font-semibold z-10 transition-colors ${
                  activeTab === 'signup' ? 'text-black' : 'text-gray-500'
                }`}
              >
                Sign up
              </button>
              <button
                onClick={() => setActiveTab('login')}
                className={`flex-1 py-2.5 text-base font-semibold z-10 transition-colors ${
                  activeTab === 'login' ? 'text-black' : 'text-gray-500'
                }`}
              >
                Login
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 mb-10">
              {/* Country Selector */}
              <div className="relative">
                <div 
                  onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                  className="relative flex items-center border border-gray-300 rounded-full px-6 py-4 bg-white hover:border-gray-400 transition-colors cursor-pointer"
                >
                  <img src={selectedCountry.flag} alt={selectedCountry.name} className="w-6 h-4 object-cover mr-3 rounded-sm" />
                  <span className="flex-1 text-black font-medium">{selectedCountry.name}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isCountryDropdownOpen ? 'rotate-180' : ''}`} />
                </div>

                {/* Country Dropdown */}
                <AnimatePresence>
                  {isCountryDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden z-20"
                    >
                      {COUNTRIES.map((country) => (
                        <div
                          key={country.code}
                          onClick={() => {
                            setSelectedCountry(country);
                            setIsCountryDropdownOpen(false);
                          }}
                          className="flex items-center px-6 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                        >
                          <img src={country.flag} alt={country.name} className="w-6 h-4 object-cover mr-3 rounded-sm" />
                          <span className="text-black font-medium">{country.name}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input Field */}
              <div className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Phone or Email"
                  className="w-full px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-black font-medium placeholder:text-gray-400 bg-white"
                  required
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors mt-2"
              >
                Continue
              </button>
            </form>

            {/* Social Login */}
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-black font-serif italic text-base">Join With</span>
              </div>
            </div>

            <div className="flex justify-center gap-6">
              <button className="w-14 h-14 rounded-full bg-[#00C300] flex items-center justify-center hover:opacity-90 transition-opacity shadow-sm">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.4 11.3c0-4.9-4.8-8.9-10.7-8.9-5.9 0-10.7 4-10.7 8.9 0 4.4 3.8 8.1 8.8 8.8.4.1 1 .3 1.1.7.1.3.1.8-.1 1.4l-.3 1.2c-.1.3-.2.8.5 1.1.7.3 1.5.1 2.2-.3 2.8-1.7 7.6-4.5 9-7.4.2-.6.2-1.2.2-1.8v-3.7z"/>
                </svg>
              </button>
              <button className="w-14 h-14 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
                <svg className="w-7 h-7" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </button>
              <button className="w-14 h-14 rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors shadow-sm">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.15 2.95.93 3.81 2.25-3.24 1.98-2.69 6.52.53 7.85-.75 1.83-1.66 3.63-2.99 4.91zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
