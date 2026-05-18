import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Zap, RotateCcw, Laptop, Camera, Gamepad, Drone, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatedButton, Section, GlassCard } from '../components/ui-elements';
import { CATEGORIES, MOCK_PRODUCTS } from '../constants';

export const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-indigo-200 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-purple-200 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold tracking-wider uppercase">
              <Zap size={14} /> The Future of Tech Access
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
              Rent Smart. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Play Smarter.
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              Experience the latest premium electronics on a budget. Laptops, cameras, drones, and more — delivered to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/browse">
                <AnimatedButton className="flex items-center gap-2">
                  Explore Marketplace <ArrowRight size={20} />
                </AnimatedButton>
              </Link>
              <Link to="/#how-it-works">
                <AnimatedButton variant="secondary" className="border border-gray-200">
                  How it works
                </AnimatedButton>
              </Link>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">10k+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Active Users</p>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">500+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Products</p>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">4.9/5</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Satisfaction</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1542317854-f9595900de6c?auto=format&fit=crop&q=80&w=1000" 
                alt="Latest Tech" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -z-10 -bottom-6 -left-6 w-full h-full bg-indigo-600 rounded-3xl" />
            
            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">Insured Rentals</p>
                <p className="text-[10px] text-gray-500">100% Damage Protection</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <Section className="py-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-gray-900">Browse Categories</h2>
          <p className="text-gray-600">Find the right gear for your next big project or hobby.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Link key={cat.id} to={`/browse?category=${cat.id}`}>
              <GlassCard className="p-0 border-none group cursor-pointer relative aspect-square">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
                  <h3 className="text-white font-bold text-xl">{cat.name}</h3>
                  <div className="h-0 group-hover:h-8 transition-all duration-300 opacity-0 group-hover:opacity-100 text-white text-sm flex items-center gap-2">
                    Browse items <ArrowRight size={14} />
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </Section>

      {/* Featured Products */}
      <Section className="bg-gray-50 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-gray-900">Featured Electronics</h2>
            <p className="text-gray-600">Handpicked items that are trending this week.</p>
          </div>
          <Link to="/browse">
            <AnimatedButton variant="outline">View All Products</AnimatedButton>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map((product) => (
            <GlassCard key={product.id} className="bg-white border-gray-100">
              <div className="relative aspect-video overflow-hidden">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-indigo-700 font-bold text-xs">
                  ${product.pricePerDay}/day
                </div>
              </div>
              <div className="p-6 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{product.categoryId}</span>
                  <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" /> {product.averageRating}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 truncate">{product.name}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{product.description}</p>
                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Deposit</p>
                    <p className="text-sm font-bold text-gray-900">${product.deposit}</p>
                  </div>
                  <Link to={`/product/${product.id}`}>
                    <AnimatedButton className="px-4 py-2 text-xs">Rent Now</AnimatedButton>
                  </Link>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* Features / How it works */}
      <Section id="how-it-works" className="py-24">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl font-bold text-gray-900">Everything you need</h2>
          <p className="text-gray-600">The seamless rental experience designed for the modern creator.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center space-y-6 group">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto transition-transform group-hover:rotate-12 duration-300">
              <Zap size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Instant Booking</h3>
            <p className="text-gray-600 leading-relaxed">Book your gear in seconds with our streamlined checkout and real-time availability calendar.</p>
          </div>
          <div className="text-center space-y-6 group">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto transition-transform group-hover:rotate-12 duration-300">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Secure Payments</h3>
            <p className="text-gray-600 leading-relaxed">Industry standard encryption and secure payment processing for total peace of mind during transactions.</p>
          </div>
          <div className="text-center space-y-6 group">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto transition-transform group-hover:rotate-12 duration-300">
              <RotateCcw size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Easy Returns</h3>
            <p className="text-gray-600 leading-relaxed">No-hassle returns and quick damage checks. We make returning gear as smooth as renting it.</p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="py-24">
        <div className="relative overflow-hidden bg-indigo-600 rounded-3xl p-12 md:p-20 text-center space-y-8 text-white">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <ShoppingCart size={200} />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold max-w-2xl mx-auto leading-tight">
            Ready to upgrade your technology workflow?
          </h2>
          <p className="text-xl text-indigo-100 max-w-xl mx-auto">
            Join thousands of creators who are scaling their business with rented premium gear.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <AnimatedButton variant="secondary" className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4">
              Get Started for Free
            </AnimatedButton>
            <AnimatedButton variant="secondary" className="bg-indigo-700 text-white border-transparent px-8 py-4">
              Talk to Sales
            </AnimatedButton>
          </div>
        </div>
      </Section>
    </div>
  );
};
