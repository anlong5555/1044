import React, { useEffect } from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';
import { Package, Zap, ShieldCheck, Truck } from 'lucide-react';

export const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="chocolate-gradient px-6 py-16 md:py-24 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gold blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent blur-[120px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-xl sm:text-3xl md:text-6xl font-serif font-black mb-2 leading-tight tracking-tighter whitespace-nowrap">
              士力架官方旗舰店达播选品
            </h1>
            <p className="text-[10px] md:text-xs text-white/60 font-medium tracking-wider mb-8">
              本程序仅供内部达人参考，不对外开放
            </p>
            
            <div className="flex flex-wrap gap-3 justify-center">
              {["运费险保障", "7天无理由", "48h闪电发货"].map((tag, i) => (
                <span key={i} className="glass text-white text-[10px] md:text-xs font-bold px-5 py-2 rounded-full border border-white/20 shadow-lg">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="max-w-4xl mx-auto -mt-10 px-4 relative z-20">
        <div className="glass rounded-3xl shadow-2xl flex overflow-hidden border border-white/40">
          {[
            { num: products.length, label: "精选款式", icon: <Package size={18} className="text-primary" /> },
            { num: "9.9", label: "秒杀起价", icon: <Zap size={18} className="text-primary fill-primary" /> },
            { num: "100%", label: "正品保障", icon: <ShieldCheck size={18} className="text-primary" /> },
            { num: "官旗发货", label: "物流保障", icon: <Truck size={18} className="text-primary" /> }
          ].map((stat, i) => (
            <div key={i} className="flex-1 text-center py-4 md:py-5 border-r border-border last:border-r-0 hover:bg-primary/5 transition-colors group">
              <div className="flex justify-center mb-1 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
              <div className="text-primary text-sm md:text-lg font-black font-serif leading-none">{stat.num}</div>
              <div className="text-[8px] md:text-[9px] text-text-light font-bold uppercase tracking-widest mt-1.5 opacity-70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6 md:p-20">
        <div className="flex items-center justify-between mb-10 md:mb-16">
          <div className="flex items-center gap-4 flex-1 section-title">
            <span className="text-primary font-serif text-2xl md:text-4xl font-black italic">全部选品</span>
          </div>
          <div className="hidden md:flex gap-2">
            <span className="text-[10px] font-black text-text-light uppercase tracking-widest">Scroll to explore</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-10">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </main>
    </motion.div>
  );
};
