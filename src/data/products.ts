export interface Product {
  id: string;
  brand: string;
  name: string;
  spec: string;
  netWeight: string;
  shelfLife: string;
  livePrice: string;
  originalPrice?: string;
  tags: string[];
  points: string[];
  image: string;
  badge?: string;
  badgeType?: 'gold' | 'red';
  commission?: string;
  prizeInfo?: {
    title: string;
    desc: string;
  };
}

export const products: Product[] = [
  {
    id: "1",
    brand: "SNICKERS · 士力架官方旗舰店",
    name: "士力架 花生牛奶夹心巧克力 10g×22根/盒",
    spec: "10g × 22根/盒",
    netWeight: "220g/盒",
    shelfLife: "52周（约一年）",
    livePrice: "19.9",
    tags: ["0反式脂肪酸", "撕开即食", "量多价优"],
    points: [
      "品牌背书强：士力架是玛氏公司旗下知名糖果品牌，与德芙、M&M's、绿箭、益达等同属一个集团，品牌信任度极高",
      "原料优质：精选奶源、严选原料可可脂、0反式脂肪酸，健康无负担",
      "口感劲道：牛奶巧克力 + 柔软焦糖 + 酥脆花生，层层包裹，口感丰富",
      "花式吃法：撕开即食、夏日冷藏、烘焙蛋糕等多种场景，增加互动话题",
      "实惠经济：量多价优，22根大容量，比线下门店更划算，转化率高"
    ],
    image: "/4.jpg",
    commission: "直播专属价"
  },
  {
    id: "2",
    brand: "SNICKERS · 士力架",
    name: "士力架 花生牛奶夹心巧克力 20g×14根",
    spec: "20g × 14根/袋",
    netWeight: "280g/袋",
    shelfLife: "12个月",
    livePrice: "19.9",
    tags: ["经典款", "随身携带", "实惠两袋"],
    points: [
      "品牌信赖：士力架是玛氏公司旗下知名糖果品牌，全球畅销",
      "原料优质：精选奶源、严选原料可可脂、0反式脂肪酸，健康零食首选",
      "口感劲道：经典20g大条，满足感十足",
      "实惠两袋：直播间专属两袋装，量多价优，比线下门店更划算"
    ],
    image: "/士力架20g14根.png",
    commission: "直播价两袋"
  },
  {
    id: "3",
    brand: "SNICKERS · 士力架 金榜题名",
    name: "士力架 金包装 花生夹心巧克力 20g×7条",
    spec: "20g × 7条（共140g）",
    netWeight: "140g/袋",
    shelfLife: "12个月",
    livePrice: "9.9",
    tags: ["金榜题名", "抽奖6666元", "备考能量"],
    badge: "引流爆款",
    badgeType: "gold",
    points: [
      "真材实料，能量拉满：一口补充满满能量，缓解备考疲劳",
      "金榜题名限定包装：黄金配色，高颜值礼物感，适合送学生、考生",
      "便携分享装：独立小包装，方便随身携带",
      "专属抽奖活动：购买即有机会赢取6666元奖学金，中奖率超99.9%"
    ],
    image: "/2.png",
    commission: "9.9引流款",
    prizeInfo: {
      title: "专属抽奖活动：中奖率超99.9%！",
      desc: "购买即可参与抽奖，最高赢取6666元奖学金，还有66元、6.6元等现金红包，人人有奖！"
    }
  },
  {
    id: "4",
    brand: "DOVE · 德芙",
    name: "德芙 丝滑牛奶巧克力 4.5g×15颗+精美铁盒",
    spec: "4.5g × 15颗 + 精美铁盒",
    netWeight: "67.5g",
    shelfLife: "12个月",
    livePrice: "9.9",
    tags: ["丝滑口感", "精美铁盒", "送礼佳品"],
    points: [
      "优质原料：0反式脂肪酸；高精细研磨，丝滑口感",
      "单独包装：每个巧克力都是独立小包装，适合分享",
      "精美铁盒：附赠高颜值动物图案精美铁盒，可重复使用",
      "价格实惠：经济实惠的选择，可以作为小礼物送给亲朋好友",
      "品牌信誉：德芙知名品牌，纵享丝滑"
    ],
    image: "/downloadImg.jpg",
    commission: "高颜值引流",
    prizeInfo: {
      title: "赠品加倍：内含精美动物铁盒！",
      desc: "15颗独立包装巧克力 + 精美收藏铁盒，高颜值送礼，办公室首选！"
    }
  },
  {
    id: "5",
    brand: "SNICKERS · 士力架",
    name: "士力架 花生牛奶夹心巧克力 10g×10根",
    spec: "10g × 10根",
    netWeight: "100g",
    shelfLife: "12个月",
    livePrice: "9.9",
    tags: ["小份轻量", "随手零食", "9.9秒杀"],
    points: [
      "品牌信赖：士力架官方出品",
      "原料优质：0反式脂肪酸，健康零食",
      "口感劲道：10g一根恰到好处，不腻不多",
      "小份轻量：轻巧便携，不占空间",
      "超值引流：9.9元10根，极致性价比"
    ],
    image: "/downloadImg.png",
    commission: "9.9引流款"
  },
  {
    id: "6",
    brand: "DOVE · 德芙",
    name: "德芙小清新 13g×16根",
    spec: "13g × 16根/盒",
    netWeight: "208g",
    shelfLife: "12个月",
    livePrice: "24.9",
    originalPrice: "39.9",
    tags: ["清新口感", "便携包装", "新品上架"],
    points: [
      "德芙经典小清新口味，奶香浓郁，清爽不腻",
      "13g独立包装，16根一盒，份量十足",
      "精选可可脂，0反式脂肪酸，品质保障",
      "直播间专属价，立省¥15，超高性价比"
    ],
    image: "/德芙小清新.png",
    commission: "直播专属价"
  },
  {
    id: "7",
    brand: "DOVE · 德芙",
    name: "德芙什锦 16×1盒(222g)",
    spec: "222g / 盒",
    netWeight: "222g",
    shelfLife: "12个月",
    livePrice: "24.9",
    originalPrice: "39.9",
    tags: ["多种口味", "家庭装", "超值组合"],
    points: [
      "德芙什锦装，多种口味一次满足",
      "222g大盒装，份量丰富，分享更尽兴",
      "精选可可脂，0反式脂肪酸，品质保障",
      "直播间专属价，立省¥15，超高性价比"
    ],
    image: "/德芙什锦.png",
    commission: "直播专属价"
  },
  {
    id: "8",
    brand: "脆香米",
    name: "脆香米 192g 巧克力",
    spec: "192g / 盒",
    netWeight: "192g",
    shelfLife: "12个月",
    livePrice: "23.9",
    originalPrice: "35.9",
    tags: ["酥脆口感", "香浓可口", "超值两盒"],
    points: [
      "玛氏经典产品，酥脆口感，巧克力+脆米的完美结合",
      "192g大盒装，分享感强，适合家庭和办公室",
      "两盒装更划算，¥45.9得两盒，单盒低至¥22.9",
      "直播间专属价，超高性价比"
    ],
    image: "/脆香米.png",
    commission: "两盒更划算"
  },
  {
    id: "9",
    brand: "彩虹",
    name: "彩虹软糖 50g",
    spec: "50g / 袋",
    netWeight: "50g",
    shelfLife: "12个月",
    livePrice: "19.9",
    tags: ["多彩口味", "Q弹软糯", "3袋起购"],
    points: [
      "彩虹软糖，色彩缤纷，童年回忆杀",
      "小包装方便携带，随时随地分享快乐",
      "3袋装¥19.9，6袋装¥35.9，多买更划算",
      "儿童节、节日引流爆款，家长孩子都爱"
    ],
    image: "/彩虹软糖50g.png",
    commission: "三袋装"
  },
  {
    id: "10",
    brand: "彩虹",
    name: "彩虹特调棒棒糖 54g",
    spec: "54g / 袋",
    netWeight: "54g",
    shelfLife: "12个月",
    livePrice: "19.9",
    tags: ["特调口味", "趣味棒棒", "3袋起购"],
    points: [
      "彩虹棒棒糖，特调口味，造型可爱吸睛",
      "54g袋装，独立包装，小朋友的最爱",
      "3袋¥19.9，6袋¥38.8，多买更优惠",
      "儿童节、生日派对引流爆品"
    ],
    image: "/彩虹特调棒棒糖54g.png",
    commission: "三袋装"
  },
  {
    id: "11",
    brand: "DOVE · 德芙",
    name: "德芙 4.5g×40粒",
    spec: "4.5g × 40粒",
    netWeight: "180g",
    shelfLife: "12个月",
    livePrice: "19.9",
    tags: ["量大实惠", "分享装", "19.9特价"],
    points: [
      "德芙40粒量贩装，经典丝滑牛奶口味",
      "小颗独立包装，方便分享，办公室零食首选",
      "19.9元40粒，平均不到5毛钱一颗，超值划算",
      "送礼、自留两相宜，节日引流爆款"
    ],
    image: "/德芙40粒.png",
    commission: "19.9爆款"
  },
  {
    id: "12",
    brand: "绿箭",
    name: "绿箭口香糖 100片",
    spec: "100片 / 袋",
    netWeight: "135g",
    shelfLife: "18个月",
    livePrice: "19.9",
    tags: ["清新口气", "量大实惠", "居家必备"],
    points: [
      "绿箭经典薄荷味，100片大包装，家庭/办公室常备",
      "清新口气，随时随地，社交必备",
      "19.9元100片，平均每片不到2毛钱，超值划算",
      "超市同款，价格更优，引流爆款"
    ],
    image: "/绿箭100.png",
    commission: "直播专属价"
  },
  {
    id: "13",
    brand: "DOVE · 德芙",
    name: "德芙0蔗糖黑巧 38g",
    spec: "38g / 根",
    netWeight: "38g",
    shelfLife: "12个月",
    livePrice: "17.9",
    tags: ["0蔗糖", "健康轻食", "2根起购"],
    points: [
      "0蔗糖添加，健康轻食人群首选",
      "纯正黑巧克力，可可含量高，口感浓郁醇苦",
      "2根¥17.9，4根¥32.9，健康零食首选",
      "健身/控糖人群精准引流，高客单价转化"
    ],
    image: "/德芙0蔗糖黑巧.png",
    commission: "健康首选"
  },
  {
    id: "14",
    brand: "绿箭",
    name: "绿箭无糖口香糖 56g×3瓶",
    spec: "56g × 3瓶",
    netWeight: "168g",
    shelfLife: "12个月",
    livePrice: "22.9",
    tags: ["无糖配方", "三种口味"],
    points: [
      "经典薄荷味：纯粹清凉，瞬间唤醒味蕾",
      "玫瑰薄荷味：花香与薄荷融合，温柔清新",
      "茉莉绿茶味：茶香+茉莉香，淡雅回甘",
      "品牌信任：绿箭百年经典，品质稳定"
    ],
    image: "/绿箭无糖口香糖.png",
    commission: "直播专属价"
  },
  {
    id: "15",
    brand: "绿箭",
    name: "绿箭薄荷糖 23.8g×3罐",
    spec: "23.8g × 3罐",
    netWeight: "71.4g",
    shelfLife: "18个月",
    livePrice: "19.9",
    tags: ["便携装", "清新口气"],
    points: [
      "清新口气：快速消除口腔异味",
      "便携包装：小巧瓶装设计，放口袋、包包随时取用",
      "国民品牌：绿箭百年口碑，品质稳定",
      "多场景适用：办公提神、社交必备、饭后去味"
    ],
    image: "/绿箭薄荷糖.png",
    commission: "直播专属价"
  },
  {
    id: "16",
    brand: "DOVE · 德芙",
    name: "德芙碗装巧克力 234g",
    spec: "234g / 碗",
    netWeight: "234g",
    shelfLife: "12个月",
    livePrice: "27.9",
    tags: ["送礼首选", "精美包装"],
    points: [
      "德芙经典碗装：经典玻璃杯装设计，高档大气",
      "优选可可：选用优质可可豆，口感细腻丝滑",
      "234g大分量：分量足，可分享",
      "品牌保障：德芙百年经典，玛氏出品"
    ],
    image: "/德芙碗装234g.png",
    commission: "直播专属价"
  },
  {
    id: "17",
    brand: "SNICKERS · 士力架",
    name: "士力架聚能来财",
    spec: "20g×20根",
    netWeight: "400g",
    shelfLife: "12个月",
    livePrice: "32.9",
    tags: ["节日送礼", "聚能来财"],
    points: [
      "聚能来财寓意：新年/节日送礼首选，寓意财源滚滚",
      "精美包装：高档大气，送礼有面子",
      "士力架能量补充：花生夹心，补充体力",
      "品牌背书：士力架官方旗舰店出品"
    ],
    image: "/士力架聚能来财.png",
    commission: "直播专属价"
  },
  {
    id: "18",
    brand: "德芙",
    name: "注心饼干 丝滑牛奶巧克力",
    spec: "20g×5盒",
    netWeight: "100g",
    shelfLife: "12个月",
    livePrice: "19.9",
    tags: ["丝滑口感", "香脆可口"],
    points: [
      "丝滑牛奶巧克力口味：浓郁巧克力注心",
      "香脆注心：酥脆饼干外壳，浓郁注心",
      "直播专属价：19.9特惠价，超高性价比",
      "零食常备：居家办公、追剧零食"
    ],
    image: "/注心饼干.png",
    commission: "直播专属价"
  }
];
