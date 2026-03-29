import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ShieldCheck, Truck, RotateCcw, Package, X } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="p-20 text-center font-serif">
        <h2 className="text-4xl font-black mb-4">404</h2>
        <p className="text-text-light mb-8">商品未找到</p>
        <Link to="/" className="bg-primary text-white px-8 py-3 rounded-full font-bold">返回首页</Link>
      </div>
    );
  }

  const imageUrl = product.image.startsWith('/') ? product.image : `https://picsum.photos/seed/${product.image}/800/800`;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-32 bg-white"
    >
      {/* Zoom Overlay */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <motion.button 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors p-2"
            >
              <X size={32} strokeWidth={1.5} />
            </motion.button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={imageUrl}
              alt={product.name}
              className="max-w-full max-h-full object-contain pointer-events-none"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sub Nav */}
      <nav className="glass px-4 py-3 flex items-center gap-4 sticky top-14 z-40 shadow-sm">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 px-3 py-2 hover:bg-primary/5 rounded-full transition-colors active:scale-95 group">
          <ChevronLeft size={20} className="text-primary group-hover:-translate-x-0.5 transition-transform" />
          <span className="text-sm font-bold text-primary">返回</span>
        </button>
        <div className="flex flex-col flex-1 min-w-0">
          <div className="font-black text-sm text-primary truncate leading-none mb-1">{product.name}</div>
          <div className="text-[9px] font-black text-text-light uppercase tracking-widest">{product.brand.split(' · ')[0]}</div>
        </div>
        <div className="bg-primary text-white text-[9px] font-black px-3 py-1.5 rounded-full tracking-wider uppercase">Official</div>
      </nav>

      <div className="max-w-6xl mx-auto md:grid md:grid-cols-2 md:gap-12 md:p-12">
        {/* Hero Image */}
        <div 
          onClick={() => setIsZoomed(true)}
          className="w-full bg-[#f9f3ee] flex items-center justify-center aspect-square md:rounded-[3rem] overflow-hidden sticky md:top-32 h-fit shadow-inner cursor-zoom-in group"
        >
          <motion.img 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            src={imageUrl} 
            alt={product.name} 
            className="w-full h-full object-contain p-8 md:p-12 transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="p-6 md:p-0">
          {/* Header Info */}
          <div className="mb-8">
            <div className="text-accent font-black text-[10px] uppercase tracking-[0.3em] mb-3">Product Details</div>
            <h1 className="text-3xl md:text-5xl font-serif font-black text-primary leading-[1.1] mb-6 tracking-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-6 mb-8">
              <div className="flex flex-col">
                <span className="text-[10px] text-text-light font-bold uppercase tracking-widest mb-1">Live Price</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-6xl font-black text-accent font-mono tracking-tighter leading-none">{product.livePrice}</span>
                  <span className="text-sm font-bold text-primary">RMB</span>
                </div>
              </div>
              {product.originalPrice && (
                <div className="flex flex-col border-l border-border pl-6">
                  <span className="text-[10px] text-text-light font-bold uppercase tracking-widest mb-1">Official</span>
                  <span className="text-xl text-text-light line-through font-mono opacity-50 leading-none">¥{product.originalPrice}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag, i) => (
                <span key={i} className="bg-primary/5 text-primary text-[10px] font-black px-4 py-2 rounded-full border border-primary/10 uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Prize Banner */}
          {product.prizeInfo && (
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="mb-10 bg-gradient-to-br from-primary to-primary-light text-white rounded-[2rem] p-8 relative overflow-hidden shadow-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-xl shadow-lg">🎁</div>
                  <h3 className="text-lg font-serif font-black italic text-gold-light">{product.prizeInfo.title}</h3>
                </div>
                <p className="text-sm text-white/80 leading-relaxed font-medium">{product.prizeInfo.desc}</p>
              </div>
            </motion.div>
          )}

          {/* Content Sections */}
          <div className="space-y-12">
            {/* Specs */}
            <section>
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-primary"></span> Specifications
              </h2>
              <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                {[
                  ["主品规格", product.spec],
                  ["净含量", product.netWeight],
                  ["保质期", product.shelfLife],
                  ["发货时效", "48h · 上海发货"],
                  ["物流方式", "圆通 / 邮政"],
                  ["售后保障", "运费险 + 7天无理由"]
                ].map(([label, value], i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-[10px] text-text-light font-bold uppercase tracking-widest mb-1">{label}</span>
                    <span className="text-sm font-black text-primary">{value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Selling Points */}
            <section>
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-primary"></span> Selling Points
              </h2>
              <div className="space-y-6">
                {product.points.map((point, i) => (
                  <div key={i} className="flex gap-5 group">
                    <div className="text-2xl font-serif font-black italic text-gold/30 group-hover:text-gold transition-colors duration-500 leading-none">
                      0{i + 1}
                    </div>
                    <p className="text-sm md:text-base leading-relaxed text-text font-medium pt-1">
                      {point.includes('：') ? (
                        <>
                          <strong className="font-black text-primary block mb-1">{point.split('：')[0]}</strong>
                          <span className="text-text-light">{point.split('：')[1]}</span>
                        </>
                      ) : point}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Guarantees */}
            <section className="bg-bg rounded-[2rem] p-8 border border-border">
              <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-6">Service Guarantees</h2>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <ShieldCheck size={18} />, title: "运费险", desc: "全程无忧" },
                  { icon: <RotateCcw size={18} />, title: "7天无理由", desc: "退换自由" },
                  { icon: <Truck size={18} />, title: "快速发货", desc: "上海直发" },
                  { icon: <Package size={18} />, title: "官方正品", desc: "玛氏直供" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary border border-border">
                      {item.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[11px] font-black text-primary leading-none mb-1">{item.title}</span>
                      <span className="text-[9px] text-text-light font-bold uppercase tracking-tighter">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

    </motion.div>
  );
};
