import { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { GlassCard, AnimatedButton, Section } from '../components/ui-elements';
import { CATEGORIES, MOCK_PRODUCTS } from '../constants';
import { cn } from '../lib/utils';

export const Browse = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('newest');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || p.categoryId === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Explore the Marketplace</h1>
          <p className="text-gray-600 max-w-2xl">Find the perfect professional electronics for your next big project.</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-1/3">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            <AnimatedButton 
              variant={!selectedCategory ? 'primary' : 'secondary'}
              className="px-4 py-2 text-sm whitespace-nowrap"
              onClick={() => setSelectedCategory(null)}
            >
              All Gear
            </AnimatedButton>
            {CATEGORIES.map(cat => (
              <AnimatedButton 
                key={cat.id}
                variant={selectedCategory === cat.id ? 'primary' : 'secondary'}
                className="px-4 py-2 text-sm whitespace-nowrap"
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </AnimatedButton>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-6">
          <p className="text-sm text-gray-500 font-medium">
            Showing <span className="text-gray-900">{filteredProducts.length}</span> individual items
          </p>
          <div className="flex items-center gap-4">
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <GlassCard className="bg-white border-gray-100 h-full flex flex-col">
                    <Link to={`/product/${product.id}`} className="block relative aspect-video overflow-hidden">
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" referrerPolicy="no-referrer" />
                      <div className="absolute top-4 left-4 bg-indigo-600 text-white px-2 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                        Available
                      </div>
                    </Link>
                    <div className="p-6 flex-grow space-y-3 flex flex-col">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded">{product.categoryId}</span>
                        <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
                          <Star size={14} className="fill-yellow-400 text-yellow-400" /> {product.averageRating}
                        </div>
                      </div>
                      <Link to={`/product/${product.id}`}>
                        <h3 className="text-xl font-bold text-gray-900 line-clamp-1 hover:text-indigo-600 transition-colors uppercase tracking-tight">{product.name}</h3>
                      </Link>
                      <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed flex-grow">{product.description}</p>
                      
                      <div className="pt-4 flex items-center justify-between border-t border-gray-50">
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Starting at</p>
                          <p className="text-2xl font-black text-gray-900 tracking-tight">${product.pricePerDay}<span className="text-sm font-normal text-gray-500">/day</span></p>
                        </div>
                        <Link to={`/product/${product.id}`}>
                          <AnimatedButton className="px-5 py-2.5 text-sm font-bold bg-gray-900 hover:bg-black uppercase tracking-wider">
                            Details
                          </AnimatedButton>
                        </Link>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
              <Search size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">No products found</h3>
            <p className="text-gray-500 max-w-sm mx-auto">We couldn't find any items matching your current filters. Try adjusting your search or category selection.</p>
            <AnimatedButton 
              variant="outline" 
              onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}
              className="mt-4"
            >
              Clear all filters
            </AnimatedButton>
          </div>
        )}
      </div>
    </div>
  );
};
