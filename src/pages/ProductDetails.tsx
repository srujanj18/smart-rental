import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Zap, ArrowLeft, Calendar, Info, ShieldAlert } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { AnimatedButton, Section, GlassCard } from '../components/ui-elements';
import { useState } from 'react';

export const ProductDetails = () => {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  if (!product) return <div className="pt-32 text-center h-screen">Product not found.</div>;

  return (
    <div className="pt-24 pb-20 px-6 bg-white min-h-screen">
      <Section className="max-w-7xl mx-auto">
        <Link to="/browse" className="inline-flex items-center gap-2 text-indigo-600 font-bold mb-8 hover:translate-x--[-5px] transition-transform">
          <ArrowLeft size={20} /> Back to Browse
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square rounded-3xl overflow-hidden border border-gray-100 shadow-2xl"
            >
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((_, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden cursor-pointer border border-gray-100 hover:border-indigo-600 transition-colors">
                  <img src={product.images[0]} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full w-fit">
                {product.categoryId}
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-none uppercase">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 text-gray-600">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={16} className={s <= Math.floor(product.averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                  ))}
                  <span className="ml-1 font-bold text-gray-900">{product.averageRating}</span>
                </div>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span className="text-sm font-medium">{product.reviewCount} Reviews</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">In Stock: {product.stock}</span>
              </div>
            </div>

            <div className="p-8 bg-gray-50 rounded-3xl space-y-6">
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black text-gray-900">${product.pricePerDay}</span>
                <span className="text-gray-500 mb-1 font-medium">/ per day</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Start Date</label>
                  <input type="date" className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">End Date</label>
                  <input type="date" className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
              </div>
              <AnimatedButton className="w-full py-4 text-lg font-bold uppercase tracking-widest">
                Reserve Now
              </AnimatedButton>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 font-medium">Security Deposit</span>
                <span className="text-gray-900 font-bold">${product.deposit} (Refundable)</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Safety First</p>
                  <p className="text-xs text-gray-500">Every item is sanitized and tested before delivery.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                  <Zap size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Instant Approval</p>
                  <p className="text-xs text-gray-500">Fast document verification and booking confirmation.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Description</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {product.description} Experience ultimate performance and stunning design. This {product.name} is meticulously maintained and comes with all original accessories for a seamless rental experience.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{key}</span>
                    <span className="text-sm font-bold text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
