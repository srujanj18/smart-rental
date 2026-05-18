import { motion } from 'motion/react';
import { User, Package, Calendar, Settings, Bell, CreditCard, ChevronRight, Star, Clock, ShieldCheck } from 'lucide-react';
import { GlassCard, AnimatedButton, Section } from '../components/ui-elements';
import { cn } from '../lib/utils';
import { MOCK_PRODUCTS } from '../constants';

const ActiveRentalCard = ({ product, status }: { product: any, status: string }) => (
  <GlassCard className="bg-white border-gray-100 overflow-hidden flex flex-col md:flex-row p-0">
    <div className="w-full md:w-48 aspect-square shrink-0">
      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    </div>
    <div className="p-6 flex-grow flex flex-col justify-between">
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{product.categoryId}</span>
          <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{status}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 uppercase tracking-tight">{product.name}</h3>
        <p className="text-xs text-gray-500 font-medium">Date: May 15 - May 20, 2026</p>
      </div>
      <div className="pt-4 flex items-center justify-between border-t border-gray-50">
        <div className="flex items-center gap-1 text-sm font-bold text-indigo-600 cursor-pointer hover:underline">
          View Details <ChevronRight size={14} />
        </div>
        <AnimatedButton variant="outline" className="px-4 py-1.5 text-xs">Manage</AnimatedButton>
      </div>
    </div>
  </GlassCard>
);

export const Dashboard = () => {
  const stats = [
    { label: 'Active Rentals', value: '3', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Bookings', value: '12', icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Reward Points', value: '450', icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Notifications', value: '2 New', icon: Bell, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="pt-24 pb-20 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="relative group">
            <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-xl">
              JD
            </div>
            <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-lg border border-gray-100 hover:bg-gray-50 transition-colors">
              <Settings size={16} className="text-gray-600" />
            </button>
          </div>
          <div className="text-center md:text-left space-y-1 flex-grow">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">John Doe</h1>
            <p className="text-gray-500 font-medium italic">Premium Member since May 2025</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full flex items-center gap-1">
                <CreditCard size={12} /> Payment Verified
              </span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full flex items-center gap-1">
                <ShieldCheck size={12} /> ID Verified
              </span>
            </div>
          </div>
          <AnimatedButton variant="primary" className="shrink-0 font-bold uppercase tracking-widest">
            Create New Rental
          </AnimatedButton>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <GlassCard key={stat.label} hover={false} className="bg-white border-gray-100 p-6 flex items-center gap-4">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm", stat.bg, stat.color)}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black text-gray-900">{stat.value}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Active Rentals</h2>
              <button className="text-sm font-bold text-indigo-600 hover:underline">View All History</button>
            </div>
            <div className="space-y-6">
              <ActiveRentalCard product={MOCK_PRODUCTS[0]} status="In Delivery" />
              <ActiveRentalCard product={MOCK_PRODUCTS[1]} status="Active" />
            </div>

            <div className="pt-8 space-y-6">
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Recommended for you</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MOCK_PRODUCTS.slice(2, 4).map(p => (
                  <GlassCard key={p.id} className="bg-white border-gray-100 p-4 shrink-0">
                    <img src={p.images[0]} alt={p.name} className="w-full aspect-video object-cover rounded-xl mb-4" referrerPolicy="no-referrer" />
                    <h3 className="font-bold text-gray-900 uppercase tracking-tight truncate">{p.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                       <span className="text-lg font-black text-indigo-600">${p.pricePerDay}/d</span>
                       <AnimatedButton variant="outline" className="px-3 py-1 text-[10px] uppercase font-black">Quick View</AnimatedButton>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Recent Activity</h2>
              <div className="bg-white border border-gray-100 rounded-3xl p-6 space-y-6 shadow-sm">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center shrink-0 text-indigo-600">
                      {i === 1 ? <Package size={18} /> : i === 2 ? <CreditCard size={18} /> : <Clock size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        {i === 1 ? 'MacBook Pro Shipped' : i === 2 ? 'Payment Received' : 'Return Confirmed'}
                      </p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                ))}
                <AnimatedButton variant="ghost" className="w-full text-xs font-bold uppercase tracking-widest text-indigo-600">
                  Load More Activity
                </AnimatedButton>
              </div>
            </div>

            <div className="bg-indigo-600 rounded-3xl p-8 text-white space-y-4">
              <Star className="text-yellow-400 fill-yellow-400" size={32} />
              <h3 className="text-xl font-black uppercase tracking-tight">Upgrade to Pro</h3>
              <p className="text-indigo-100 text-sm leading-relaxed">Get free delivery, insurance coverage, and 20% off on all rentals.</p>
              <AnimatedButton variant="secondary" className="w-full bg-white text-indigo-600 font-black uppercase tracking-wider text-xs">
                Learn More
              </AnimatedButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
