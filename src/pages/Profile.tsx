import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LogOut, 
  Ticket, 
  Star, 
  CreditCard, 
  Package, 
  User as UserIcon, 
  MapPin,
  ChevronRight,
  FileText
} from 'lucide-react';
import { useStore } from '../store/useStore';

type TabType = 'orders' | 'profile' | 'address' | 'rewards';
type OrderTabType = 'to-pay' | 'storage' | 'processing' | 'shipped' | 'cancelled';

export default function Profile() {
  const { user, logout, updateProfile } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('orders');
  const [activeOrderTab, setActiveOrderTab] = useState<OrderTabType>('to-pay');

  // Form state for Edit Profile
  const [formData, setFormData] = useState({
    name: user?.name || '',
    gender: user?.gender || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    // Could add a toast notification here
  };

  const menuItems = [
    { id: 'orders', label: 'My Orders', icon: FileText, desc: 'Manage your orders' },
    { id: 'profile', label: 'Edit Profile', icon: UserIcon, desc: 'Update your information' },
    { id: 'address', label: 'Address Book', icon: MapPin, desc: 'Manage delivery addresses' },
    { id: 'rewards', label: 'Earned Rewards', icon: Star, desc: 'View your rewards' },
  ];

  const orderTabs = [
    { id: 'to-pay', label: 'To Pay' },
    { id: 'storage', label: 'In Storage' },
    { id: 'processing', label: 'Processing' },
    { id: 'shipped', label: 'Shipped' },
    { id: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full lg:w-80 shrink-0 space-y-6">
          
          {/* User Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
            <button 
              onClick={handleLogout}
              className="absolute top-6 right-6 text-xs font-semibold text-gray-500 hover:text-black transition-colors underline underline-offset-4"
            >
              Log out
            </button>
            
            <div className="flex items-center gap-4 mb-6 mt-2">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200">
                <UserIcon className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-black uppercase tracking-wide">
                  {user.name}
                </h2>
                <div className="flex gap-3 mt-1 text-xs font-medium text-gray-500">
                  <button onClick={() => setActiveTab('profile')} className="hover:text-black transition-colors">EDIT PROFILE</button>
                  <button className="hover:text-black transition-colors">ACCOUNT SETTINGS</button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">My Points</p>
                <div className="flex items-center text-xl font-display font-bold">
                  0 <ChevronRight className="w-4 h-4 ml-1 text-gray-400" />
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">More Benefits</p>
                <div className="flex items-center text-xs font-bold uppercase">
                  Member Rewards <ChevronRight className="w-4 h-4 ml-1 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 grid grid-cols-2 gap-y-8 gap-x-4 text-center">
            <div>
              <p className="text-2xl font-display font-bold text-black mb-1">0</p>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Vouchers</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-black mb-1">0</p>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Lucky Points</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-black mb-1">0</p>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Hint Cards</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-black mb-1">0</p>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Early Pass</p>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabType)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                    isActive ? 'bg-gray-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-red-600' : 'text-gray-400'}`} />
                    <div className="text-left">
                      <p className={`font-bold text-sm ${isActive ? 'text-red-600' : 'text-black'}`}>
                        {item.label}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-red-600' : 'text-gray-300'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 min-h-[600px]">
          
          {/* Orders View */}
          {activeTab === 'orders' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full flex flex-col"
            >
              <h1 className="text-2xl font-display font-bold text-black mb-8">My Orders</h1>
              
              {/* Order Tabs */}
              <div className="flex border-b border-gray-100 mb-12 overflow-x-auto hide-scrollbar">
                {orderTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveOrderTab(tab.id as OrderTabType)}
                    className={`px-6 py-4 text-sm font-bold whitespace-nowrap transition-colors relative ${
                      activeOrderTab === tab.id ? 'text-red-600' : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    {tab.label}
                    {activeOrderTab === tab.id && (
                      <motion.div 
                        layoutId="activeOrderTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Empty State */}
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium">You don't have any orders yet.</p>
              </div>
            </motion.div>
          )}

          {/* Edit Profile View */}
          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-2xl font-display font-bold text-black mb-8">Edit Profile</h1>
              
              <form onSubmit={handleProfileUpdate} className="max-w-2xl space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-black font-medium"
                      placeholder="Enter your name"
                    />
                  </div>

                  {/* Gender */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Gender</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-black font-medium appearance-none bg-white"
                    >
                      <option value="">Select Gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-black font-medium"
                      placeholder="Enter your email"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-black font-medium"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Delivery Address</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-black font-medium resize-none"
                    placeholder="Enter your full delivery address"
                  />
                </div>

                <div className="pt-6">
                  <button 
                    type="submit"
                    className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg shadow-black/10"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Placeholder for other tabs */}
          {(activeTab === 'address' || activeTab === 'rewards') && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full flex flex-col items-center justify-center text-center"
            >
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-black mb-2">Coming Soon</h2>
              <p className="text-gray-500 font-medium">This feature is currently under development.</p>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
