import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export const BrandStory: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-10"
    >
      <nav className="bg-primary text-white px-4 py-3 flex items-center gap-3 sticky top-14 z-40 shadow-md">
        <button onClick={() => navigate(-1)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div className="font-bold text-sm">品牌故事</div>
      </nav>

      <div className="max-w-3xl mx-auto p-6 md:p-10">
        <div className="bg-white rounded-2xl shadow-sm border border-border p-6 md:p-10 space-y-6">
          <h1 className="text-2xl font-black text-primary border-b-4 border-gold inline-block pb-1 mb-4">
            士力架：横扫饥饿，真材实料
          </h1>
          
          <div className="space-y-4 text-text leading-relaxed text-sm md:text-base">
            <p className="indent-8">
              士力架（Snickers）是玛氏食品公司（Mars Incorporated）旗下的知名巧克力品牌。自1930年诞生以来，士力架凭借其独特的“花生+焦糖+牛轧糖+巧克力”的经典组合，迅速风靡全球，成为世界上最畅销的巧克力棒之一。
            </p>
            
            <div className="bg-bg p-4 rounded-xl border-l-4 border-accent">
              <h3 className="font-bold text-accent mb-2">核心理念</h3>
              <p>“横扫饥饿，做回自己” —— 这是士力架深入人心的品牌口号。它不仅仅是一块巧克力，更是一种能量的象征，旨在为那些在忙碌生活中感到疲惫、饥饿的人们提供即时的能量补充。</p>
            </div>

            <p className="indent-8">
              在中国市场，士力架官方旗舰店始终致力于为消费者提供最高品质的产品。我们坚持使用优质奶源、严选可可脂，并严格控制生产工艺，确保每一块士力架都达到“0反式脂肪酸”的健康标准。
            </p>

            <h2 className="text-xl font-bold text-primary mt-8 mb-4">德芙：纵享丝滑</h2>
            <p className="indent-8">
              作为同属玛氏集团的姐妹品牌，德芙（Dove）则代表了巧克力的另一种极致——丝滑。德芙巧克力以其细腻的口感和高雅的形象，成为了中国巧克力市场的领军品牌。
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <img src="https://picsum.photos/seed/chocolate-factory/400/300" alt="Factory" className="rounded-xl shadow-sm" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/cocoa-beans/400/300" alt="Cocoa" className="rounded-xl shadow-sm" referrerPolicy="no-referrer" />
            </div>

            <p className="indent-8 mt-6">
              无论是追求能量补给的士力架，还是追求味蕾享受的德芙，我们都希望通过直播间，将这份甜蜜与能量传递给每一位消费者。感谢各位达人的支持，让我们一起创造更多爆款！
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
