import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  Compass, 
  LayoutGrid, 
  Heart,      
  Newspaper,  
  Settings, 
  User, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Zap,
  Briefcase, 
  PenTool,
  GraduationCap, 
  Cpu,
  Clock,
  Bookmark,
  ArrowUpRight,
  FolderPlus, 
  List,       
  Grid as GridIcon, 
  MoreHorizontal, 
  Activity,    
  AlertCircle,
  ArrowDownUp, 
  TrendingUp,  
  Users,
  Calendar,    
  Tag,         
  Share2,      
  MessageSquare,
  Sparkles,    
  ShieldCheck, 
  Lightbulb,    
  Key,         
  LogOut,
  Command,
  Play,
  Menu,
  MousePointer2,
  Flame, 
  Timer,
  Mic,            
  FileSpreadsheet,
  FileCheck2,
  Trophy 
} from 'lucide-react';

const AppStoreUI = () => {
  const [activeTab, setActiveTab] = useState('Discovery');
  const [searchFocused, setSearchFocused] = useState(false);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0); 
  const [marketCategory, setMarketCategory] = useState('All');
  const [marketSearchTerm, setMarketSearchTerm] = useState('');
  const [marketSortBy, setMarketSortBy] = useState('popular'); 
  const [myAppsView, setMyAppsView] = useState('grid');
  const [newsCategory, setNewsCategory] = useState('All');

  // --- 注入自定义 CSS 动画 ---
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes float-3d {
        0% { transform: scale(1.05) translate(0, 0) rotate(0deg); }
        50% { transform: scale(1.1) translate(1%, -1%) rotate(1deg); }
        100% { transform: scale(1.05) translate(0, 0) rotate(0deg); }
      }
      @keyframes light-sweep {
        0% { transform: translateX(-100%) skewX(-20deg); opacity: 0; }
        50% { opacity: 0.5; }
        100% { transform: translateX(200%) skewX(-20deg); opacity: 0; }
      }
      @keyframes gradient-pulse {
        0% { opacity: 0.6; transform: scale(1); }
        50% { opacity: 0.9; transform: scale(1.02); }
        100% { opacity: 0.6; transform: scale(1); }
      }
      @keyframes fade-in-up {
        0% { opacity: 0; transform: translateY(10px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes fade-in {
        0% { opacity: 0; }
        100% { opacity: 1; }
      }
      @keyframes float-slow {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-6px); }
      }
      @keyframes float-delay {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-6px); }
      }
      
      .animate-float-3d { animation: float-3d 20s infinite ease-in-out alternate; }
      .animate-light-sweep { animation: light-sweep 8s infinite cubic-bezier(0.4, 0, 0.2, 1); }
      .animate-gradient-pulse { animation: gradient-pulse 8s infinite ease-in-out; }
      .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
      .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
      .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
      .animate-float-delay { animation: float-delay 7s ease-in-out infinite 1s; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // --- 数据源区域 ---

  // 1. 基础应用数据 (用于其他列表) - 更新：用会议纪要替换公文写作
  const featuredApps = [
    { id: 101, name: "AI 翻译官", category: "跨境业务", rating: 4.9, icon: "🌐", color: "bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600", image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop", status: "normal" },
    { id: 102, name: "HR 招聘助手", category: "人力资源", rating: 4.8, icon: "👥", color: "bg-gradient-to-br from-pink-50 to-pink-100 text-pink-600", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop", status: "update" }, 
    { id: 105, name: "智能会议纪要", category: "效率工具", rating: 4.7, icon: <Mic className="text-purple-600" />, color: "bg-gradient-to-br from-purple-50 to-purple-100 text-purple-600", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop", status: "normal" },
    { id: 104, name: "代码审计 Pro", category: "IT 开发", rating: 4.9, icon: "🛡️", color: "bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop", status: "maintenance" }, 
  ];
  
  const topCharts = [
    { rank: 1, name: "会议纪要通", category: "效率工具", icon: "🎙️", color: "bg-gradient-to-br from-purple-50 to-purple-100 text-purple-600", version: "v2.3", trend: "up" },
    { rank: 2, name: "信贷审批辅助", category: "信贷业务", icon: "💰", color: "bg-gradient-to-br from-yellow-50 to-yellow-100 text-yellow-600", version: "v1.0", trend: "same" },
    { rank: 3, name: "智能客服机器人", category: "客户服务", icon: "🤖", color: "bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-600", version: "v4.1", trend: "up" },
    { rank: 4, name: "数据可视化精灵", category: "数据分析", icon: "📊", color: "bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600", version: "v2.0", trend: "down" },
    { rank: 5, name: "邮件智能回复", category: "办公辅助", icon: "📧", color: "bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600", version: "v1.5", trend: "up" },
  ];

  const marketApps = [
    { id: 201, name: "风险预警雷达", category: "风险合规", desc: "实时监控信贷风险信号", icon: "📡", color: "bg-gradient-to-br from-red-50 to-red-100 text-red-600", users: "3.2k", rating: 4.9, popular: true },
    { id: 202, name: "营销文案生成", category: "市场营销", desc: "一键生成理财产品推广文案", icon: "📢", color: "bg-gradient-to-br from-orange-50 to-orange-100 text-orange-600", users: "1.5k", rating: 4.7, popular: false },
    { id: 203, name: "SQL 智能编写", category: "IT研发", desc: "自然语言转 SQL 查询语句", icon: "💻", color: "bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600", users: "5.8k", rating: 4.9, popular: true },
    { id: 204, name: "合同比对助手", category: "风险合规", desc: "快速识别合同版本差异", icon: "⚖️", color: "bg-gradient-to-br from-teal-50 to-teal-100 text-teal-600", users: "2.1k", rating: 4.6, popular: false },
    { id: 205, name: "客户画像分析", category: "市场营销", desc: "深度挖掘客户潜在需求", icon: "🎯", color: "bg-gradient-to-br from-rose-50 to-rose-100 text-rose-600", users: "900+", rating: 4.5, popular: false },
    { id: 206, name: "API 接口文档", category: "IT研发", desc: "自动生成标准化接口文档", icon: "📄", color: "bg-gradient-to-br from-gray-100 to-gray-200 text-gray-600", users: "4.2k", rating: 4.8, popular: true },
    { id: 207, name: "员工报销助手", category: "行政办公", desc: "OCR 识别发票自动填单", icon: "🧾", color: "bg-gradient-to-br from-green-50 to-green-100 text-green-600", users: "8k+", rating: 4.7, popular: false },
    { id: 208, name: "培训课件制作", category: "人力资源", desc: "AI 辅助生成培训 PPT", icon: "🎓", color: "bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600", users: "600+", rating: 4.4, popular: false },
  ];

  // 2. 首页轮播图
  const heroStories = [
    {
      id: 1,
      tag: "核心引擎",
      title: "新一代智能决策引擎",
      subtitle: "基于千亿级参数大模型，深度融合业务规则。",
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop", 
      bgGradient: "bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-950",
      accent: "cyan",
      btnText: "探索能力"
    },
    {
      id: 2,
      tag: "安全架构",
      title: "实时反欺诈风控平台",
      subtitle: "构建全链路数字防御体系。毫秒级风险识别与拦截。",
      image: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=1200&auto=format&fit=crop",
      bgGradient: "bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-950",
      accent: "emerald",
      btnText: "查看架构"
    },
    {
      id: 3,
      tag: "数据洞察",
      title: "全行数据资产管理平台",
      subtitle: "打破数据孤岛，实现全域数据连接。实时可视化透视业务脉搏。",
      image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop", 
      bgGradient: "bg-gradient-to-br from-rose-900 via-orange-900 to-slate-950",
      accent: "orange",
      btnText: "启动分析"
    }
  ];

  // 3. 办公效率工具 (Bento Grid 数据 - 3 个核心展示: 1个大横条 + 2个方形)
  const officeToolsBento = [
    {
      id: 101,
      layout: "main", 
      name: "AI 翻译官",
      category: "跨境业务",
      desc: "支持 40+ 语种实时会议同传与文档翻译。",
      bg: "bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500",
      image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop",
      icon: <span className="text-2xl">🌐</span>,
      badge: "热门 TOP1",
      badgeIcon: <Flame size={12} className="text-orange-400 fill-orange-400" />,
      lightText: true
    },
    {
      id: 102,
      layout: "normal", 
      name: "HR 招聘助手",
      category: "人力资源",
      desc: "自动筛选简历。",
      bg: "bg-gradient-to-br from-pink-500 to-rose-400",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
      icon: <span className="text-2xl">👥</span>,
      lightText: true
    },
    {
      id: 105,
      layout: "normal", // 改为 normal 方形
      name: "智能会议纪要",
      category: "效率工具",
      desc: "语音转文字，提取待办。",
      bg: "bg-gradient-to-r from-violet-500 to-purple-600",
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop",
      icon: <Mic className="text-white" />,
      lightText: true
    }
  ];

  // 4. 资讯数据
  const newsItems = [
    { id: 301, title: "关于加强生成式人工智能服务管理的通知", tag: "监管", date: "2小时前", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400", featured: true },
    { id: 302, title: "我行投产全栈自主可控 AI 算力平台", tag: "动态", date: "5小时前", img: "https://images.unsplash.com/photo-1558494949-ef526b01201b?q=80&w=400", featured: false },
    { id: 303, title: "金融大模型落地实践报告", tag: "前沿", date: "1天前", img: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?q=80&w=400", featured: false },
    { id: 304, title: "数字化转型优秀案例评选结果公示", tag: "行内", date: "2天前", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400", featured: false },
  ];
  
  // 5. 场景专题
  const collections = [
      { id: 'c1', title: "新人入职", subtitle: "快速上手", icon: <Briefcase size={20} />, gradient: "from-orange-400 to-pink-500", count: 5 },
      { id: 'c2', title: "合规工具", subtitle: "法务必备", icon: <ShieldCheck size={20} />, gradient: "from-blue-400 to-indigo-500", count: 8 },
      { id: 'c3', title: "公文创作", subtitle: "报告神器", icon: <PenTool size={20} />, gradient: "from-emerald-400 to-teal-500", count: 4 },
  ];

  // 6. 新品数据
  const newArrivals = [
      { id: 401, name: "客户情绪分析", category: "客户服务", icon: "😊", color: "bg-gradient-to-br from-rose-50 to-rose-100 text-rose-600", desc: "识别通话录音情绪" },
      { id: 402, name: "PPT 一键美化", category: "办公辅助", icon: "📊", color: "bg-gradient-to-br from-orange-50 to-orange-100 text-orange-600", desc: "智能排版与配色" },
      { id: 403, name: "漏洞扫描器", category: "信息安全", icon: "🐛", color: "bg-gradient-to-br from-green-50 to-green-100 text-green-600", desc: "代码静态扫描" },
  ];

  const upcomingEvents = [
      { id: 'e1', title: "Prompt 提示词工程进阶培训", date: "10月28日 14:00", loc: "科技楼 305 会议室", type: "培训" },
      { id: 'e2', title: "金融大模型黑客马拉松决赛", date: "11月05日 09:00", loc: "总行大礼堂", type: "比赛" }
  ];

  // 7. 依赖于基础数据的变量
  const myFolders = [
      { id: 'f1', name: '每日必用', count: 3, apps: [featuredApps[0], topCharts[0]] },
      { id: 'f2', name: '风控套件', count: 2, apps: [topCharts[1], marketApps[0]] }
  ];

  // --- 逻辑处理区域 ---

  const nextHero = () => setCurrentHeroIndex((prev) => (prev + 1) % heroStories.length);
  const prevHero = () => setCurrentHeroIndex((prev) => (prev - 1 + heroStories.length) % heroStories.length);

  useEffect(() => {
    const timer = setInterval(nextHero, 6000); 
    return () => clearInterval(timer);
  }, []);

  const currentStory = heroStories[currentHeroIndex];

  // --- 页面渲染组件 ---

  // 页面 1: 探索 (Discovery) - 紧凑型 Dashboard 布局
  const renderDiscovery = () => (
    <div className="grid grid-cols-12 gap-6 pb-8">
      {/* --- 左侧主区域 (75%) --- */}
      <div className="col-span-9 flex flex-col gap-6">
        
        {/* 上部分：Hero 3D 轮播 (高度 320px) */}
        <div className="relative w-full h-[320px] rounded-[32px] overflow-hidden group shadow-lg border border-white/20 bg-black flex-shrink-0">
            <div className={`absolute inset-0 transition-colors duration-1000 ${currentStory.bgGradient} animate-gradient-pulse`}></div>
            <div key={currentStory.id} className="absolute inset-0 w-full h-full animate-fade-in">
                <div className="absolute inset-0 bg-cover bg-center animate-float-3d opacity-90" style={{ backgroundImage: `url(${currentStory.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 w-full p-8 z-10 flex flex-col items-start justify-center h-full">
                  <span className={`text-[10px] font-bold text-${currentStory.accent}-300 uppercase tracking-[0.2em] border border-${currentStory.accent}-500/30 px-3 py-1 rounded-full bg-${currentStory.accent}-500/20 mb-4`}>{currentStory.tag}</span>
                  <h2 className="text-4xl font-black text-white mb-2 leading-tight drop-shadow-xl max-w-lg">{currentStory.title}</h2>
                  <p className="text-slate-200 text-base mb-6 leading-relaxed font-light max-w-md drop-shadow">{currentStory.subtitle}</p>
                  <div className="flex gap-4">
                      <button className={`bg-white text-slate-950 hover:bg-${currentStory.accent}-50 font-bold px-6 py-2.5 rounded-xl text-sm transition-all shadow-lg flex items-center gap-2`}>
                          <Play size={16} fill="currentColor" /> {currentStory.btnText}
                      </button>
                  </div>
                </div>
            </div>
            {/* Nav Dots */}
            <div className="absolute bottom-6 right-8 flex gap-2 z-20">
                {heroStories.map((_, idx) => (
                    <button key={idx} onClick={() => setCurrentHeroIndex(idx)} className={`h-1.5 transition-all duration-500 rounded-full shadow-lg ${idx === currentHeroIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/30 hover:bg-white/60'}`} />
                ))}
            </div>
        </div>

        {/* 下部分：双栏布局 (工具 + 动态) */}
        <div className="grid grid-cols-2 gap-6">
           
           {/* 左下：办公效率工具 (1+2 布局，共3个) */}
           <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">办公效率工具 <ChevronRight className="text-slate-400" size={16} /></h3>
                  <button className="text-indigo-600 text-xs font-bold hover:bg-indigo-50 px-2 py-1 rounded transition-colors">全部</button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                  {officeToolsBento.map((item) => (
                    <div 
                      key={item.id}
                      className={`
                        relative group rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer border border-black/5 flex flex-col
                        ${item.layout === 'main' ? 'col-span-2 aspect-[2/1]' : ''}
                        ${item.layout === 'wide' ? 'col-span-2 aspect-[2/1]' : ''}
                        ${item.layout === 'tall' ? 'col-span-1 row-span-2 aspect-[1/2]' : ''}
                        ${item.layout === 'normal' ? 'col-span-1 aspect-square' : ''}
                        ${item.bg}
                      `}
                    >
                      {/* Background Image & Texture */}
                      <div className={`absolute inset-0 overflow-hidden`}>
                          <div className={`absolute w-full h-full inset-0 bg-cover bg-center mix-blend-overlay opacity-60 transition-transform duration-700 ease-out group-hover:scale-110`} style={{ backgroundImage: `url(${item.image})` }} />
                          <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay pointer-events-none" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>
                      </div>
                      
                      {/* Content */}
                      <div className="relative z-10 h-full flex flex-col p-4 justify-between">
                          <div className="flex items-start justify-between">
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm backdrop-blur-md border ${item.lightText ? 'bg-white/20 border-white/20 text-white' : 'bg-slate-100 border-slate-200 text-slate-700'}`}>{item.icon}</div>
                              {item.badge && (
                                  <span className="text-[9px] font-bold bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-full border border-white/10">{item.badge}</span>
                              )}
                          </div>
                          <div>
                              <h3 className={`font-bold leading-tight text-lg mb-1 ${item.lightText ? 'text-white' : 'text-slate-900'}`}>{item.name}</h3>
                              <p className={`text-[10px] leading-relaxed line-clamp-2 ${item.lightText ? 'text-white/80' : 'text-slate-500'}`}>{item.desc}</p>
                          </div>
                      </div>
                    </div>
                  ))}
              </div>
           </div>

           {/* 右下：最新动态 (列表) */}
           <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">最新动态 <Newspaper className="text-slate-400" size={16} /></h3>
                  <button className="text-indigo-600 text-xs font-bold hover:bg-indigo-50 px-2 py-1 rounded transition-colors">更多</button>
              </div>
              <div className="flex flex-col gap-3">
                  {newsItems.map((news, idx) => (
                      <div key={idx} className="flex gap-3 bg-white p-3 rounded-[20px] border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group h-[88px]">
                          <div className="w-24 h-full rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 relative">
                              <img src={news.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                          </div>
                          <div className="flex flex-col justify-between py-0.5 flex-1 min-w-0">
                              <div>
                                  <div className="flex items-center gap-2 mb-1">
                                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${news.tag === '监管' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>{news.tag}</span>
                                      <span className="text-[10px] text-slate-400">{news.date}</span>
                                  </div>
                                  <h4 className="text-sm font-bold text-slate-800 leading-snug line-clamp-1 group-hover:text-indigo-600 transition-colors">{news.title}</h4>
                              </div>
                              <div className="flex items-center text-[10px] font-bold text-slate-400 group-hover:text-indigo-600 transition-colors mt-auto">
                                  阅读详情 <ArrowUpRight size={12} className="ml-0.5" />
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
           </div>

        </div>
      </div>

      {/* --- 右侧侧边栏 (25%) --- */}
      <div className="col-span-3 flex flex-col gap-6">
          
          {/* 场景专题 */}
          <div className="bg-white rounded-[24px] border border-slate-200 p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2"><LayoutGrid size={16} className="text-indigo-600" /> 场景专题</h3>
              <div className="space-y-3">
                  {collections.map((col, idx) => (
                      <div key={col.id} className="group flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors border border-transparent hover:border-slate-100">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white bg-gradient-to-br ${col.gradient} shadow-sm`}>{col.icon}</div>
                          <div className="flex-1">
                              <h4 className="font-bold text-slate-800 text-sm">{col.title}</h4>
                              <p className="text-xs text-slate-400">{col.subtitle}</p>
                          </div>
                          <ChevronRight size={14} className="text-slate-300 group-hover:text-slate-500" />
                      </div>
                  ))}
              </div>
          </div>

          {/* 每日小贴士 */}
          <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-[24px] p-5 text-white shadow-lg relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-2xl -mr-6 -mt-6"></div>
              <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                      <Lightbulb size={18} className="text-yellow-300" />
                      <span className="text-xs font-bold uppercase tracking-wider opacity-80">每日一技</span>
                  </div>
                  <p className="text-sm font-medium leading-snug mb-4">"在 Prompt 中指定角色（如数据分析师），能让回答精准度提升 40%。"</p>
                  <div className="text-xs font-bold opacity-80 group-hover:opacity-100 flex items-center gap-1">学习更多 <ArrowUpRight size={12}/></div>
              </div>
          </div>

          {/* 工具排行榜 */}
          <div className="bg-white rounded-[24px] border border-slate-200 p-5 shadow-sm flex-1">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2"><Trophy size={16} className="text-amber-500" /> 工具排行榜</h3>
              <div className="space-y-1">
                  {topCharts.map((app, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                          <div className={`w-6 text-center font-black italic text-lg ${idx === 0 ? 'text-amber-500' : idx === 1 ? 'text-slate-400' : idx === 2 ? 'text-orange-700' : 'text-slate-300'}`}>
                              {app.rank}
                          </div>
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm shadow-sm border border-black/5 ${app.color}`}>
                              {app.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-bold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">{app.name}</h4>
                              <p className="text-[10px] text-slate-400 truncate">{app.category}</p>
                          </div>
                          {app.trend === 'up' && <TrendingUp size={12} className="text-green-500" />}
                          {app.trend === 'down' && <TrendingUp size={12} className="text-red-400 rotate-180" />}
                      </div>
                  ))}
              </div>
              <button className="w-full mt-3 text-xs font-bold text-slate-500 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50 py-2 rounded-lg transition-colors">
                  查看完整榜单
              </button>
          </div>
      </div>
    </div>
  );

  // 页面 2: 应用集市 (Market)
  const renderMarket = () => {
    const categories = ['All', '风险合规', '市场营销', 'IT研发', '行政办公', '人力资源'];
    let filteredApps = marketApps.filter(app => {
        const matchesCategory = marketCategory === 'All' || app.category === marketCategory;
        const matchesSearch = app.name.toLowerCase().includes(marketSearchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    if (marketSortBy === 'rating') {
        filteredApps.sort((a, b) => b.rating - a.rating);
    } 

    return (
      <div className="animate-fade-in-up">
        {/* Header Section */}
        <div className="mt-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
           <div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">应用集市</h1>
              <p className="text-slate-500 font-medium text-lg">发现更多金融科技创新工具，赋能业务增长。</p>
           </div>
           
           <div className="flex gap-3 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
               <div className="relative group">
                   <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                   <input 
                      type="text" 
                      placeholder="搜索工具..." 
                      value={marketSearchTerm}
                      onChange={(e) => setMarketSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2.5 rounded-xl bg-transparent text-sm focus:outline-none focus:bg-slate-50 transition-colors w-56 font-medium text-slate-700 placeholder:text-slate-400" 
                   />
               </div>
               <div className="w-px bg-slate-200 my-2"></div>
               <div className="relative">
                   <select 
                      value={marketSortBy} 
                      onChange={(e) => setMarketSortBy(e.target.value)}
                      className="appearance-none pl-4 pr-10 py-2.5 rounded-xl bg-transparent text-sm focus:outline-none focus:bg-slate-50 text-slate-700 font-bold cursor-pointer hover:bg-slate-50 transition-colors"
                   >
                       <option value="popular">最热</option>
                       <option value="new">最新</option>
                       <option value="rating">评分</option>
                   </select>
                   <ArrowDownUp size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
               </div>
           </div>
        </div>

        {/* Trending Banner */}
        {marketCategory === 'All' && !marketSearchTerm && (
            <div className="mb-12">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <TrendingUp size={16} className="text-indigo-500" /> 本周飙升
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {marketApps.filter(app => app.popular).slice(0, 3).map(app => (
                        <div key={app.id} className="bg-gradient-to-br from-slate-800 to-indigo-950 rounded-[24px] p-6 text-white flex items-center gap-5 shadow-xl shadow-indigo-200/50 cursor-pointer hover:scale-[1.02] transition-transform group border border-white/10">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl border border-white/10 shadow-inner ${app.color.replace('text-', 'text-opacity-80 text-').replace('bg-gradient-to-br', 'bg-gradient-to-br opacity-20')}`}>
                                {app.icon}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-lg mb-1 group-hover:text-indigo-200 transition-colors">{app.name}</h4>
                                <div className="flex items-center gap-3 text-xs text-slate-300 font-medium">
                                    <span className="flex items-center gap-1"><Star size={12} className="fill-amber-400 text-amber-400" /> {app.rating}</span>
                                    <span>{app.users} 用户</span>
                                </div>
                            </div>
                            <button className="bg-white/10 p-3 rounded-xl text-white hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/5">
                                <ArrowUpRight size={20} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-6 mb-2 scrollbar-hide">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setMarketCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all shadow-sm border ${marketCategory === cat ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-indigo-600 shadow-indigo-200' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300'}`}
            >
              {cat === 'All' ? '全部' : cat}
            </button>
          ))}
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-20">
          {filteredApps.map(app => (
            <div key={app.id} className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex items-start justify-between mb-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-black/5 group-hover:scale-110 transition-transform ${app.color}`}>
                  {app.icon}
                </div>
                <div className="p-2.5 rounded-full bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
                  <Bookmark size={20} />
                </div>
              </div>
              <div className="mb-5 flex-1">
                <div className="flex gap-2 mb-2">
                    <span className="text-[10px] font-bold text-indigo-600 bg-gradient-to-r from-indigo-50 to-blue-50 px-2 py-0.5 rounded border border-indigo-100">{app.category}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">{app.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{app.desc}</p>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-bold">
                      <span className="flex items-center gap-1"><Users size={14} className="text-slate-400"/> {app.users}</span>
                      <span className="flex items-center gap-1"><Star size={14} className="text-amber-400 fill-amber-400" /> {app.rating}</span>
                  </div>
                  <button className="text-indigo-600 font-bold text-xs hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">查看详情</button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredApps.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <Search size={64} className="mb-4 opacity-10" />
                <p className="font-medium">未找到相关工具</p>
            </div>
        )}
      </div>
    );
  };

  // 页面 3: 我的工具 (MyApps)
  const renderMyApps = () => (
    <div className="animate-fade-in-up">
       <div className="mt-8 mb-8 flex items-end justify-between">
           <div>
             <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">我的工具</h1>
             <p className="text-slate-500 text-lg">管理您的常用工具、文件夹与收藏。</p>
           </div>
           
           <div className="flex items-center gap-3">
               <div className="bg-white p-1.5 rounded-xl border border-slate-200 flex shadow-sm">
                   <button 
                       onClick={() => setMyAppsView('grid')}
                       className={`p-2 rounded-lg transition-all ${myAppsView === 'grid' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}
                   >
                       <GridIcon size={20} />
                   </button>
                   <button 
                       onClick={() => setMyAppsView('list')}
                       className={`p-2 rounded-lg transition-all ${myAppsView === 'list' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}
                   >
                       <List size={20} />
                   </button>
               </div>
               <button className="flex items-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-lg hover:shadow-indigo-200 hover:-translate-y-0.5">
                   <FolderPlus size={18} /> 新建文件夹
               </button>
           </div>
       </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 p-6 rounded-3xl flex items-center gap-5 shadow-sm">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm"><Activity size={28} /></div>
                <div>
                    <p className="text-xs font-bold text-indigo-800 uppercase tracking-wider mb-1">本周节省时间</p>
                    <h3 className="text-3xl font-black text-slate-900">4.5 <span className="text-sm font-bold text-slate-500">小时</span></h3>
                </div>
            </div>
            <div className="bg-white border border-slate-200 p-6 rounded-3xl flex items-center gap-5 shadow-sm">
                <div className="w-14 h-14 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl flex items-center justify-center text-slate-600"><Zap size={28} /></div>
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">高频使用</p>
                    <h3 className="text-xl font-bold text-slate-900">AI 翻译官</h3>
                </div>
            </div>
            <div className="bg-white border border-slate-200 p-6 rounded-3xl flex items-center gap-5 shadow-sm">
                <div className="w-14 h-14 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl flex items-center justify-center text-slate-600"><LayoutGrid size={28} /></div>
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">已启用工具</p>
                    <h3 className="text-3xl font-black text-slate-900">12 <span className="text-sm font-bold text-slate-500">个</span></h3>
                </div>
            </div>
        </div>

        {/* Workspaces */}
        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          工作区
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {myFolders.map(folder => (
                <div key={folder.id} className="bg-white border border-slate-200 p-6 rounded-[24px] hover:border-indigo-300 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group">
                    <div className="flex items-center justify-between mb-6">
                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 text-amber-600 flex items-center justify-center">
                                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"/></svg>
                             </div>
                             <h3 className="font-bold text-slate-900 text-lg">{folder.name}</h3>
                         </div>
                         <div className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 transition-colors">
                             <MoreHorizontal size={20} />
                         </div>
                    </div>
                    <div className="flex items-center gap-2 pl-1">
                        {folder.apps.map((app, i) => (
                             <div key={i} className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm shadow-sm border border-black/5 ${app?.color}`} title={app.name}>
                                 {app.icon || app.desc?.slice(0,1)}
                             </div>
                        ))}
                        <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-100 flex items-center justify-center text-xs text-slate-400 font-bold ml-1">+{folder.count}</span>
                    </div>
                </div>
            ))}
        </div>

        {/* Favorites */}
        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Star size={20} className="text-amber-400 fill-amber-400" /> 收藏工具
        </h2>
        
        {myAppsView === 'list' ? (
            <div className="bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden mb-20">
                <div className="grid grid-cols-12 gap-4 p-5 bg-slate-50/50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <div className="col-span-5 pl-2">工具名称</div>
                    <div className="col-span-2">类别</div>
                    <div className="col-span-2">版本</div>
                    <div className="col-span-3 text-right pr-2">状态</div>
                </div>
                {topCharts.map((app, index) => (
                    <div key={index} className="grid grid-cols-12 gap-4 p-4 border-b border-slate-100 last:border-0 hover:bg-indigo-50/30 transition-colors items-center group">
                        <div className="col-span-5 flex items-center gap-4 pl-2">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-sm border border-black/5 ${app.color}`}>{app.icon}</div>
                            <h3 className="font-bold text-slate-900">{app.name}</h3>
                        </div>
                        <div className="col-span-2">
                            <span className="text-xs font-medium text-slate-600 bg-gradient-to-r from-slate-50 to-slate-100 px-2.5 py-1 rounded-md border border-slate-200">{app.category}</span>
                        </div>
                        <div className="col-span-2">
                            <span className="text-xs font-mono text-slate-400">{app.version || 'v1.0'}</span>
                        </div>
                        <div className="col-span-3 flex justify-end gap-3 pr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button className="text-slate-400 hover:text-indigo-600 p-1.5 hover:bg-indigo-50 rounded-lg transition-colors"><Settings size={18} /></button>
                             <button className="bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-indigo-600 transition-colors">打开</button>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                {topCharts.map((app, index) => (
                    <div key={index} className="bg-white p-6 rounded-[24px] border border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 transition-all cursor-pointer relative group">
                        <div className="flex items-center justify-between mb-5">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-black/5 ${app.color}`}>{app.icon}</div>
                            <button className="text-slate-300 hover:text-amber-400 transition-colors"><Star size={20} fill="currentColor" className="text-amber-400" /></button>
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1 text-lg">{app.name}</h3>
                        <p className="text-xs text-slate-500 font-medium mb-6">{app.category}</p>
                        
                        <div className="grid grid-cols-2 gap-3 mt-auto">
                            <button className="bg-gradient-to-b from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 text-slate-600 text-xs font-bold py-2.5 rounded-xl transition-colors border border-slate-200">设置</button>
                            <button className="bg-gradient-to-b from-indigo-50 to-indigo-100 hover:from-indigo-100 hover:to-indigo-200 text-indigo-700 text-xs font-bold py-2.5 rounded-xl transition-colors border border-indigo-200">打开</button>
                        </div>
                    </div>
                ))}
            </div>
        )}
    </div>
  );

  // 页面 4: 资讯动态 (News) - 保持结构，微调样式
  const renderNews = () => {
      // ... logic ...
      const categories = ['All', '监管政策', '行内动态', '技术前沿'];
      const filteredNews = newsCategory === 'All' ? newsItems.filter(n => !n.featured) : newsItems.filter(n => n.tag === newsCategory && !n.featured);
      const featuredNews = newsItems.find(n => n.featured);

      return (
        <div className="animate-fade-in-up">
           <div className="mt-8 mb-6">
               <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">资讯动态</h1>
               <p className="text-slate-500 text-lg">掌握行业前沿，洞察金融科技趋势。</p>
           </div>
           
           <div className="flex gap-3 overflow-x-auto pb-6 mb-2 scrollbar-hide">
              {categories.map(cat => (
                <button key={cat} onClick={() => setNewsCategory(cat)} className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all shadow-sm border ${newsCategory === cat ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-indigo-600 shadow-indigo-200' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}>{cat === 'All' ? '全部' : cat}</button>
              ))}
           </div>

           {featuredNews && (newsCategory === 'All' || newsCategory === featuredNews.tag) && (
               <div className="mb-12 relative w-full h-[450px] rounded-[32px] overflow-hidden group shadow-xl shadow-slate-200 cursor-pointer">
                   <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${featuredNews.img})` }} />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                   <div className="absolute bottom-0 left-0 p-10 w-full md:w-3/4">
                       <span className="inline-block px-3 py-1 bg-gradient-to-r from-rose-600 to-red-600 text-white text-xs font-bold rounded-lg mb-4 shadow-lg shadow-rose-900/30">今日头条</span>
                       <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">{featuredNews.title}</h2>
                       <p className="text-slate-200 text-lg line-clamp-2 mb-6 font-medium leading-relaxed">{featuredNews.summary}</p>
                       <div className="flex items-center gap-6 text-slate-300 text-sm font-medium">
                           <span>{featuredNews.date}</span>
                           <span className="flex items-center gap-1.5"><MessageSquare size={16} /> 12 评论</span>
                       </div>
                   </div>
               </div>
           )}

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pb-20">
               <div className="lg:col-span-2 flex flex-col gap-8">
                   {filteredNews.map(news => (
                       <div key={news.id} className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-[24px] border border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-100 transition-all cursor-pointer group relative">
                           <button className="absolute top-6 right-6 text-slate-300 hover:text-indigo-600 transition-colors z-10 bg-white/80 backdrop-blur-sm p-1.5 rounded-full"><Bookmark size={20} /></button>
                           <div className="w-full md:w-56 h-36 rounded-2xl overflow-hidden flex-shrink-0 relative">
                               <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${news.img})` }} />
                           </div>
                           <div className="flex flex-col justify-between flex-1 py-1">
                               <div>
                                   <div className="flex items-center gap-3 mb-3">
                                       <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border ${news.tag === '监管政策' ? 'bg-gradient-to-r from-rose-50 to-red-50 text-rose-600 border-rose-100' : news.tag === '行内动态' ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 border-blue-100' : 'bg-gradient-to-r from-purple-50 to-fuchsia-50 text-purple-600 border-purple-100'}`}>{news.tag}</span>
                                       <span className="text-xs text-slate-400 flex items-center gap-1 font-medium"><Clock size={12} /> {news.date}</span>
                                   </div>
                                   <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-indigo-700 transition-colors line-clamp-2">{news.title}</h3>
                                   <p className="text-slate-500 text-sm mt-3 line-clamp-2 leading-relaxed">{news.summary}</p>
                               </div>
                               <div className="flex items-center justify-between mt-4 md:mt-0">
                                   <div className="flex items-center text-sm font-bold text-slate-400 group-hover:text-indigo-600 transition-colors">阅读更多 <ArrowUpRight size={16} className="ml-1" /></div>
                                   <div className="flex gap-4 text-slate-400"><Share2 size={18} className="hover:text-slate-600 transition-colors" /></div>
                               </div>
                           </div>
                       </div>
                   ))}
               </div>

               <div className="flex flex-col gap-8">
                   <div className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-sm">
                       <h3 className="font-bold text-slate-900 mb-5 flex items-center gap-2 text-lg"><Calendar size={20} className="text-indigo-600" /> 近期活动</h3>
                       <div className="flex flex-col gap-5">
                           {upcomingEvents.map((event, idx) => (
                               <div key={idx} className="flex gap-4 pb-5 border-b border-slate-100 last:border-0 last:pb-0">
                                   <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-indigo-50 to-blue-50 text-indigo-700 rounded-2xl flex flex-col items-center justify-center font-bold text-xs border border-indigo-100">
                                       <span className="text-lg leading-none">{event.date.split(' ')[0].split('月')[1].replace('日','')}</span>
                                       <span className="text-[10px] opacity-60">日</span>
                                   </div>
                                   <div>
                                       <h4 className="font-bold text-slate-900 text-sm line-clamp-1 mb-1 hover:text-indigo-600 transition-colors cursor-pointer">{event.title}</h4>
                                       <p className="text-xs text-slate-500 font-medium">{event.date.split(' ')[1]} · {event.loc}</p>
                                       <span className="inline-block mt-2 text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md font-bold">{event.type}</span>
                                   </div>
                               </div>
                           ))}
                       </div>
                       <button className="w-full mt-5 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 py-3 rounded-xl transition-colors hover:bg-indigo-100">查看全部日历</button>
                   </div>

                   <div className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-sm">
                       <h3 className="font-bold text-slate-900 mb-5 flex items-center gap-2 text-lg"><Tag size={20} className="text-slate-400" /> 热门话题</h3>
                       <div className="flex flex-wrap gap-2">
                           {['生成式AI', '数据安全', '信创', '低代码', '跨境支付', '隐私计算', '数字人民币'].map(tag => (
                               <span key={tag} className="px-3 py-1.5 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-600 text-xs font-bold rounded-lg border border-slate-100 hover:bg-gradient-to-br hover:from-indigo-50 hover:to-blue-50 hover:text-indigo-600 hover:border-indigo-100 cursor-pointer transition-all">#{tag}</span>
                           ))}
                       </div>
                   </div>
               </div>
           </div>
        </div>
      );
  };

  // 页面 5: 个人中心 (Profile)
  const renderProfile = () => (
    <div className="animate-fade-in-up">
       {/* Profile Header */}
       <div className="relative mb-24">
          <div className="h-56 w-full bg-gradient-to-r from-indigo-600 to-blue-600 rounded-[32px] shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          </div>
          <div className="absolute -bottom-16 left-10 flex items-end gap-8">
             <div className="w-36 h-36 rounded-full bg-white p-1.5 shadow-2xl">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden border border-slate-100">
                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop" alt="User" className="w-full h-full object-cover" />
                </div>
             </div>
             <div className="mb-4">
                <h1 className="text-4xl font-black text-slate-900 mb-1">李明</h1>
                <div className="flex items-center gap-2">
                    <span className="bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded border border-indigo-200">金融科技部</span>
                    <span className="text-slate-500 font-medium">高级数据分析师</span>
                </div>
             </div>
          </div>
          <div className="absolute -bottom-16 right-10 flex gap-3 mb-4">
              <button className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">编辑资料</button>
              <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-indigo-600 transition-colors flex items-center gap-2"><LogOut size={16} /> 登出</button>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
          {/* Left Column: Info & Stats */}
          <div className="space-y-8">
              <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-6 text-lg">个人信息</h3>
                  <div className="space-y-5 text-sm">
                      <div className="flex justify-between border-b border-slate-50 pb-3">
                          <span className="text-slate-400 font-medium">工号</span>
                          <span className="font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">89002</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-50 pb-3">
                          <span className="text-slate-400 font-medium">邮箱</span>
                          <span className="font-bold text-slate-700">liming@bank.com</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-50 pb-3">
                          <span className="text-slate-400 font-medium">入职日期</span>
                          <span className="font-bold text-slate-700">2021-03-15</span>
                      </div>
                      <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">直属领导</span>
                          <span className="font-bold text-slate-700">王总监</span>
                      </div>
                  </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800 to-indigo-950 p-8 rounded-[32px] text-white shadow-xl shadow-slate-200 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/30 blur-[50px] rounded-full"></div>
                  <h3 className="font-bold mb-6 flex items-center gap-2 text-lg relative z-10"><Activity size={20} className="text-green-400"/> 本月效能</h3>
                  <div className="space-y-8 relative z-10">
                      <div>
                          <div className="flex justify-between text-sm mb-2 opacity-90 font-medium">
                              <span>工具使用时长</span>
                              <span className="font-bold">42h / 160h</span>
                          </div>
                          <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
                              <div className="bg-gradient-to-r from-blue-400 to-cyan-400 h-full w-[25%] shadow-[0_0_10px_rgba(56,189,248,0.5)]"></div>
                          </div>
                      </div>
                      <div>
                          <div className="flex justify-between text-sm mb-2 opacity-90 font-medium">
                              <span>节省工时预估</span>
                              <span className="font-bold text-green-400">+12.5h</span>
                          </div>
                          <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
                              <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-full w-[45%] shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>

          {/* Right Column: API Keys, Permissions, Logs */}
          <div className="lg:col-span-2 space-y-8">
              {/* API Keys Section */}
              <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                      <h3 className="font-bold text-slate-900 flex items-center gap-2 text-lg"><Key size={20} className="text-indigo-600"/> API 密钥管理</h3>
                      <button className="text-xs font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-100">申请新密钥</button>
                  </div>
                  <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-colors">
                          <div className="flex flex-col gap-1">
                              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Risk_Scanner_v2</span>
                              <span className="font-mono text-sm text-slate-700 font-bold bg-white px-2 py-1 rounded border border-slate-200 shadow-sm inline-block">sk-8921********9921</span>
                          </div>
                          <span className="text-xs font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full border border-green-200 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> 活跃</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 opacity-60">
                          <div className="flex flex-col gap-1">
                              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Data_Export_API</span>
                              <span className="font-mono text-sm text-slate-700 font-bold">sk-1102********3312</span>
                          </div>
                          <span className="text-xs font-bold text-slate-500 bg-slate-200 px-3 py-1 rounded-full border border-slate-300">已过期</span>
                      </div>
                  </div>
              </div>

              {/* Permissions Section */}
              <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-6 text-lg">我的权限</h3>
                  <div className="flex flex-wrap gap-3">
                      {['高级数据访问', '模型调用权限: Level 3', '跨部门协作', 'API 开发者'].map(tag => (
                          <span key={tag} className="px-4 py-2 bg-gradient-to-b from-slate-50 to-slate-100 text-slate-600 text-sm font-bold rounded-xl border border-slate-100 flex items-center gap-2 shadow-sm">
                              <ShieldCheck size={16} className="text-indigo-500"/> {tag}
                          </span>
                      ))}
                  </div>
              </div>
          </div>
       </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] text-slate-900 font-sans overflow-hidden selection:bg-indigo-500 selection:text-white">
      
      {/* Background Mesh Gradients (Subtle) */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-pulse-slow delay-1000"></div>
          <div className="absolute top-[40%] left-[40%] w-[20%] h-[20%] bg-violet-100/40 rounded-full blur-[100px] mix-blend-multiply opacity-50"></div>
      </div>

      {/* NEW: Top Navigation Bar */}
      <header className="flex-shrink-0 sticky top-0 z-50 px-6 py-4 transition-all w-full">
          {/* Glass background container for the bar */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-xl border-b border-white/50 shadow-sm -z-10"></div>
          
          <div className="max-w-7xl mx-auto flex items-center justify-between">
              {/* Left: Brand */}
              <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-700 shadow-lg shadow-indigo-500/30 flex items-center justify-center text-white">
                      <Cpu size={24} />
                  </div>
                  <div className="flex flex-col">
                      <span className="text-xl font-black text-slate-900 tracking-tighter leading-none">金融科技</span>
                      <span className="text-[10px] font-bold text-indigo-600 tracking-[0.2em] uppercase mt-0.5">工具商店</span>
                  </div>
              </div>

              {/* Center: Navigation Tabs */}
              <nav className="hidden md:flex items-center gap-2 bg-slate-100/50 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-md">
                  {[
                      { id: 'Discovery', icon: <Compass size={18} />, label: '探索' },
                      { id: 'Market', icon: <LayoutGrid size={18} />, label: '应用集市' },
                      { id: 'MyApps', icon: <Heart size={18} />, label: '我的工具' },
                      { id: 'News', icon: <Newspaper size={18} />, label: '资讯动态' }
                  ].map(item => (
                      <button
                          key={item.id}
                          onClick={() => setActiveTab(item.id)}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                              activeTab === item.id 
                              ? 'bg-white text-indigo-600 shadow-md shadow-slate-200 ring-1 ring-black/5' 
                              : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                          }`}
                      >
                          {item.icon}
                          <span>{item.label}</span>
                      </button>
                  ))}
              </nav>

              {/* Right: Actions & Profile */}
              <div className="flex items-center gap-4 flex-shrink-0">
                  {/* Search Bar */}
                  <div className={`hidden lg:flex items-center gap-2 bg-white/50 px-3 py-2 rounded-xl border border-slate-200/60 transition-all focus-within:bg-white focus-within:shadow-md focus-within:border-indigo-200 focus-within:w-64 w-48`}>
                      <Search size={16} className="text-slate-400" />
                      <input 
                        type="text" 
                        placeholder="搜索..." 
                        className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400 font-medium"
                      />
                      <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-400 border border-slate-200">
                          <Command size={10} /> K
                      </div>
                  </div>

                  <button className="relative p-2.5 rounded-full hover:bg-white hover:shadow-md text-slate-500 transition-all border border-transparent hover:border-slate-100">
                      <Bell size={20} />
                      <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse ring-2 ring-white"></span>
                  </button>

                  <div 
                    onClick={() => setActiveTab('Profile')} 
                    className={`w-10 h-10 rounded-full transition-all cursor-pointer relative group flex items-center justify-center overflow-hidden shadow-sm border-2 ${activeTab === 'Profile' ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-white hover:border-indigo-200'}`}
                  >
                     <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop" alt="User" className="w-full h-full object-cover" />
                  </div>
              </div>
          </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 relative overflow-y-auto scrollbar-hide z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 pb-20 pt-6">
          {activeTab === 'Discovery' && renderDiscovery()}
          {activeTab === 'Market' && renderMarket()}
          {activeTab === 'MyApps' && renderMyApps()}
          {activeTab === 'News' && renderNews()}
          {activeTab === 'Profile' && renderProfile()}
        </div>

        {/* FAB */}
        <button className="fixed bottom-8 right-8 bg-slate-900 text-white pl-4 pr-6 py-3.5 rounded-full flex items-center justify-center shadow-2xl shadow-slate-900/40 hover:scale-105 hover:-translate-y-1 transition-all z-50 group gap-3 border border-slate-700">
           <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center shadow-inner">
               <Zap size={18} className="text-white fill-white" />
           </div>
           <span className="font-bold text-sm">呼叫 IT 支持</span>
        </button>

      </main>
    </div>
  );
};

export default AppStoreUI;