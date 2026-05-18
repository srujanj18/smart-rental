import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { 
  Users, Package, DollarSign, List, ShieldAlert, 
  TrendingUp, ArrowUpRight, ArrowDownRight, Search, Plus, Star, Settings
} from 'lucide-react';
import { GlassCard, AnimatedButton, Section } from '../components/ui-elements';
import { cn } from '../lib/utils';
import { MOCK_PRODUCTS } from '../constants';

const data = [
  { name: 'Mon', revenue: 4000, bookings: 24 },
  { name: 'Tue', revenue: 3000, bookings: 18 },
  { name: 'Wed', revenue: 2000, bookings: 15 },
  { name: 'Thu', revenue: 2780, bookings: 20 },
  { name: 'Fri', revenue: 1890, bookings: 12 },
  { name: 'Sat', revenue: 2390, bookings: 25 },
  { name: 'Sun', revenue: 3490, bookings: 30 },
];

const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#f43f5e'];

export const Admin = () => {
  return (
    <div className="pt-24 pb-20 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight uppercase">Admin Console</h1>
            <p className="text-gray-600">Overview of your marketplace performance and operations.</p>
          </div>
          <div className="flex gap-4">
            <AnimatedButton variant="outline" className="flex items-center gap-2">
              <Plus size={18} /> Add Category
            </AnimatedButton>
            <AnimatedButton variant="primary" className="flex items-center gap-2 uppercase tracking-widest text-xs font-black">
              <Plus size={18} /> New Product
            </AnimatedButton>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Revenue', value: '$45,280', increase: '+12.5%', icon: DollarSign, color: 'indigo' },
            { label: 'Active Rentals', value: '156', increase: '+4.2%', icon: Package, color: 'purple' },
            { label: 'Total Users', value: '2,840', increase: '+18.1%', icon: Users, color: 'blue' },
            { label: 'Avg Rating', value: '4.8', increase: '+0.1', icon: Star, color: 'amber' },
          ].map((stat) => (
            <GlassCard key={stat.label} className="bg-white p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div className={`p-3 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl`}>
                  <stat.icon size={24} />
                </div>
                <div className="flex items-center gap-1 text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">
                  <TrendingUp size={12} /> {stat.increase}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-3xl font-black text-gray-900">{stat.value}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Revenue Chart */}
          <GlassCard className="bg-white p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Revenue Trends</h3>
              <select className="text-xs font-bold uppercase tracking-widest border-none bg-gray-50 p-2 rounded-lg outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    cursor={{ fill: '#f8fafc' }}
                  />
                  <Bar dataKey="revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Recent Orders List */}
          <GlassCard className="bg-white p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Recent Bookings</h3>
              <AnimatedButton variant="ghost" className="text-xs font-bold uppercase tracking-widest text-indigo-600">View All</AnimatedButton>
            </div>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                     <img src={MOCK_PRODUCTS[0].images[0]} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-gray-900 uppercase tracking-tight">MacBook Pro M3 Max</p>
                    <p className="text-xs text-gray-500">Order #BK-882{i} • 2 days ago</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-gray-900">$120.00</p>
                    <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-full uppercase">Success</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Product Management Table */}
        <GlassCard className="bg-white overflow-hidden p-0 border-gray-100 shadow-sm">
          <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Inventory Management</h3>
            <div className="relative w-full md:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Filter items..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-600" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-widest">
                  <th className="px-8 py-4">Item</th>
                  <th className="px-8 py-4">Category</th>
                  <th className="px-8 py-4">Stock</th>
                  <th className="px-8 py-4">Price</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_PRODUCTS.map(product => (
                  <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors uppercase tracking-tight">
                    <td className="px-8 py-6 flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                        <img src={product.images[0]} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <span className="font-bold text-gray-900 text-sm truncate max-w-[150px]">{product.name}</span>
                    </td>
                    <td className="px-8 py-6 text-xs font-bold text-indigo-600">{product.categoryId}</td>
                    <td className="px-8 py-6 text-sm font-bold text-gray-900">{product.stock}</td>
                    <td className="px-8 py-6 text-sm font-bold text-gray-900">${product.pricePerDay}</td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Available</span>
                    </td>
                    <td className="px-8 py-6">
                      <button className="text-gray-400 hover:text-indigo-600 transition-colors">
                        <Settings size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
