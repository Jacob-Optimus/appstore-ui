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
  Download, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Zap,
  Briefcase, 
  Wrench,    
  GraduationCap, 
  Cpu,
  FileText, 
  BarChart3,
  Filter,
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
  Package,     
  Sparkles,    
  ShieldCheck, 
  Lightbulb,    
  PenTool,
  Key,         // 新增：密钥图标
  LogOut       // 新增：登出图标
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

  // --- 数据源区域 ---

  // 1. 首页轮播图
  const heroStories = [
    {
      id: 1,
      tag: "重磅工具",
      title: "智能合规审查 2.0",
      subtitle: "基于大模型自动检测合同风险，提升法务审核效率 300%。",
      color: "from-blue-800 to-slate-900",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop", 
      btnText: "立即启用"
    },
    {
      id: 2,
      tag: "行业前沿", 
      title: "央行金融科技新规划解读",
      subtitle: "深度剖析 2026 数字金融发展重点，把握合规创新方向。",
      color: "from-cyan-700 to-blue-900",
      image: "https://images.unsplash.com/photo-1611974765270-ca1258634369?q=80&w=1600&auto=format&fit=crop",
      btnText: "阅读全文"
    },
    {
      id: 3,
      tag: "创新活动", 
      title: "“智启未来”数字金融创新大赛",
      subtitle: "第五届行内创新大赛开启报名，百万奖金池等你来挑战。",
      color: "from-indigo-600 to-slate-900",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop", 
      btnText: "立即报名"
    }
  ];

  // 2. 首页推荐应用
  const featuredApps = [
    { id: 101, name: "AI 翻译官", category: "跨境业务", rating: 4.9, icon: "🌐", image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop", status: "normal" },
    { id: 102, name: "HR 招聘助手", category: "人力资源", rating: 4.8, icon: "👥", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop", status: "update" }, 
    { id: 103, name: "公文写作帮手", category: "行政办公", rating: 4.7, icon: "✍️", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop", status: "normal" },
    { id: 104, name: "代码审计 Pro", category: "IT 开发", rating: 4.9, icon: "🛡️", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop", status: "maintenance" }, 
  ];
  
  // 新增：新品上架数据
  const newArrivals = [
      { id: 401, name: "客户情绪分析", category: "客户服务", icon: "😊", desc: "识别通话录音情绪" },
      { id: 402, name: "PPT 一键美化", category: "办公辅助", icon: "📊", desc: "智能排版与配色" },
      { id: 403, name: "漏洞扫描器", category: "信息安全", icon: "🐛", desc: "代码静态扫描" },
  ];
  
  // 新增：场景专题数据
  const collections = [
      { id: c1 => "c1", title: "新人入职包", subtitle: "快速上手行内系统", icon: <Briefcase size={24} />, color: "from-orange-400 to-pink-500", count: 5 },
      { id: c2 => "c2", title: "合规工具箱", subtitle: "法务与风控必备", icon: <ShieldCheck size={24} />, color: "from-blue-400 to-indigo-500", count: 8 },
      { id: c3 => "c3", title: "公文创作流", subtitle: "写报告不再头秃", icon: <PenTool size={24} />, color: "from-emerald-400 to-teal-500", count: 4 },
  ];

  // 3. 首页排行榜
  const topCharts = [
    { rank: 1, name: "会议纪要通", category: "效率工具", icon: "🎙️", version: "v2.3" },
    { rank: 2, name: "信贷审批辅助", category: "信贷业务", icon: "💰", version: "v1.0" },
    { rank: 3, name: "智能客服机器人", category: "客户服务", icon: "🤖", version: "v4.1" },
    { rank: 4, name: "数据可视化精灵", category: "数据分析", icon: "📊", version: "v2.0" },
    { rank: 5, name: "邮件智能回复", category: "办公辅助", icon: "📧", version: "v1.5" },
  ];

  // 4. 应用集市数据
  const marketApps = [
    { id: 201, name: "风险预警雷达", category: "风险合规", desc: "实时监控信贷风险信号", icon: "📡", users: "3.2k", rating: 4.9, popular: true },
    { id: 202, name: "营销文案生成", category: "市场营销", desc: "一键生成理财产品推广文案", icon: "📢", users: "1.5k", rating: 4.7, popular: false },
    { id: 203, name: "SQL 智能编写", category: "IT研发", desc: "自然语言转 SQL 查询语句", icon: "💻", users: "5.8k", rating: 4.9, popular: true },
    { id: 204, name: "合同比对助手", category: "风险合规", desc: "快速识别合同版本差异", icon: "⚖️", users: "2.1k", rating: 4.6, popular: false },
    { id: 205, name: "客户画像分析", category: "市场营销", desc: "深度挖掘客户潜在需求", icon: "🎯", users: "900+", rating: 4.5, popular: false },
    { id: 206, name: "API 接口文档", category: "IT研发", desc: "自动生成标准化接口文档", icon: "📄", users: "4.2k", rating: 4.8, popular: true },
    { id: 207, name: "员工报销助手", category: "行政办公", desc: "OCR 识别发票自动填单", icon: "🧾", users: "8k+", rating: 4.7, popular: false },
    { id: 208, name: "培训课件制作", category: "人力资源", desc: "AI 辅助生成培训 PPT", icon: "🎓", users: "600+", rating: 4.4, popular: false },
  ];

  // 5. 资讯数据
  const newsItems = [
    { id: 301, title: "关于加强生成式人工智能服务管理的通知", tag: "监管政策", date: "2小时前", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800", featured: true, summary: "监管机构发布最新指导意见，明确了金融机构使用 AIGC 技术的红线与底线，重点强调了数据隐私保护与模型可解释性要求。" },
    { id: 302, title: "我行投产全栈自主可控 AI 算力平台", tag: "行内动态", date: "5小时前", img: "https://images.unsplash.com/photo-1558494949-ef526b01201b?q=80&w=400", featured: false, summary: "历时 18 个月研发，打破算力瓶颈，为全行大模型应用提供强劲动力。" },
    { id: 303, title: "大模型在普惠金融场景的落地实践报告", tag: "技术前沿", date: "昨天", img: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?q=80&w=400", featured: false, summary: "深度解析三个成功案例，展示如何利用 AI 降低小微企业融资门槛。" },
    { id: 304, title: "数字化转型优秀案例评选结果公示", tag: "行内动态", date: "昨天", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400", featured: false, summary: "恭喜零售金融部、科技研发中心的三个项目荣获一等奖。" },
    { id: 305, title: "Gartner 2026 金融科技趋势预测", tag: "技术前沿", date: "2天前", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400", featured: false, summary: "生成式 AI、量子计算、Web3 将成为未来三年影响银行业的三大关键技术。" },
  ];
  
  const upcomingEvents = [
      { id: e1 => "e1", title: "Prompt 提示词工程进阶培训", date: "10月28日 14:00", loc: "科技楼 305 会议室", type: "培训" },
      { id: e2 => "e2", title: "金融大模型黑客马拉松决赛", date: "11月05日 09:00", loc: "总行大礼堂", type: "比赛" }
  ];

  const myFolders = [
      { id: 'f1', name: '每日必用', count: 3, apps: [featuredApps[0], featuredApps[2], topCharts[0]] },
      { id: 'f2', name: '风控套件', count: 2, apps: [topCharts[1], marketApps[0]] }
  ];

  // --- 逻辑处理区域 ---

  const nextHero = () => setCurrentHeroIndex((prev) => (prev + 1) % heroStories.length);
  const prevHero = () => setCurrentHeroIndex((prev) => (prev - 1 + heroStories.length) % heroStories.length);

  useEffect(() => {
    const timer = setInterval(nextHero, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentStory = heroStories[currentHeroIndex];

  // --- 页面渲染组件 ---

  // 页面 1: 探索 (Discovery)
  const renderDiscovery = () => (
    <>
      <div className="mt-8 mb-6">
         <h2 className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-1">10月24日 星期四</h2>
         <h1 className="text-4xl font-bold text-slate-900 tracking-tight">今日推荐</h1>
      </div>

      {/* Hero Carousel */}
      <div className="relative w-full h-[500px] rounded-[32px] overflow-hidden group shadow-2xl shadow-slate-300/60 border border-white/20 mb-12 bg-slate-900">
        <div key={currentStory.id} className="absolute inset-0 w-full h-full animate-fade-in">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear scale-100 group-hover:scale-105" style={{ backgroundImage: `url(${currentStory.image})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 to-transparent opacity-80" />
            <div className="absolute inset-0 p-12 flex flex-col justify-end items-start">
              <span className="text-xs font-bold text-white/90 uppercase tracking-wider bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 shadow-sm mb-4">
                  {currentStory.tag}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg max-w-3xl">
                  {currentStory.title}
              </h2>
              <p className="text-white/80 text-xl mb-8 line-clamp-2 max-w-2xl drop-shadow-md">
                  {currentStory.subtitle}
              </p>
              <button className="bg-white hover:bg-cyan-50 text-slate-900 font-bold px-8 py-3 rounded-full text-base transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2">
                  {currentStory.btnText}
                  <ChevronRight size={18} />
              </button>
            </div>
        </div>
        <button onClick={(e) => { e.stopPropagation(); prevHero(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-white/20 z-20"><ChevronLeft size={24} /></button>
        <button onClick={(e) => { e.stopPropagation(); nextHero(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-white/20 z-20"><ChevronRight size={24} /></button>
        <div className="absolute bottom-8 right-12 flex gap-3 z-20">
            {heroStories.map((_, idx) => (
                <button key={idx} onClick={() => setCurrentHeroIndex(idx)} className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentHeroIndex ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'}`} />
            ))}
        </div>
      </div>
      
      {/* 新增：精选场景专题 (Curated Collections) */}
      <div className="mb-12">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            场景专题 <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">精选</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {collections.map((col, index) => (
                  <div key={index} className={`relative overflow-hidden rounded-3xl p-6 text-white bg-gradient-to-br ${col.color} shadow-lg cursor-pointer hover:scale-[1.02] transition-transform group`}>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-[50px] rounded-full group-hover:bg-white/30 transition-colors" />
                      <div className="relative z-10 flex flex-col h-full justify-between min-h-[140px]">
                          <div className="flex justify-between items-start">
                              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/10 text-white">
                                  {col.icon}
                              </div>
                              <span className="text-xs font-bold bg-black/20 px-2 py-1 rounded-lg backdrop-blur-md border border-white/10">{col.count} 个工具</span>
                          </div>
                          <div>
                              <h4 className="text-xl font-bold mb-1">{col.title}</h4>
                              <p className="text-sm text-white/80">{col.subtitle}</p>
                          </div>
                      </div>
                  </div>
              ))}
          </div>
      </div>

      <div className="w-full h-px bg-slate-200 my-10" />

      {/* Featured Apps Grid */}
      <div className="mb-4 flex items-center justify-between">
         <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">办公效率工具 <ChevronRight className="text-slate-400" /></h3>
         <button className="text-cyan-600 text-sm hover:underline font-medium">查看全部</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {featuredApps.map((app) => (
          <div key={app.id} className="group flex flex-col p-4 rounded-3xl bg-white border border-slate-200 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-1 shadow-sm cursor-pointer">
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden mb-4 shadow-sm">
               <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${app.image})` }} />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-40" />
               <div className="absolute bottom-3 left-3">
                  <p className="text-[10px] font-bold text-white uppercase tracking-wide drop-shadow-md bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded">{app.category}</p>
                  <h4 className="text-lg font-bold text-white leading-tight drop-shadow-md mt-1">{app.name}</h4>
               </div>
               
               {app.status === 'update' && (
                   <div className="absolute top-3 right-3 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg animate-pulse">
                       v2.0 更新
                   </div>
               )}
               {app.status === 'maintenance' && (
                   <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center z-20 rounded-2xl">
                       <div className="bg-white/90 px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg">
                           <AlertCircle size={16} className="text-orange-500" />
                           <span className="text-xs font-bold text-slate-800">维护中</span>
                       </div>
                   </div>
               )}
            </div>
            <div className="flex items-center justify-between mt-auto">
               <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-sm border border-slate-200">{app.icon}</div>
                  <div className="flex flex-col">
                     <span className="text-[10px] text-slate-400">评分</span>
                     <span className="text-xs font-bold text-yellow-500 flex items-center gap-0.5">{app.rating} <Star size={8} fill="currentColor" /></span>
                  </div>
               </div>
               <button className="bg-slate-100 hover:bg-cyan-600 hover:text-white text-cyan-700 font-bold px-4 py-1.5 rounded-full text-xs transition-colors">启用</button>
            </div>
          </div>
        ))}
      </div>
      
      {/* 新增：每日小贴士 Banner */}
      <div className="mb-12 bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center gap-6 relative overflow-hidden">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm flex-shrink-0 z-10">
              <Lightbulb size={24} className="fill-indigo-100" />
          </div>
          <div className="flex-1 z-10">
              <h4 className="font-bold text-indigo-900 text-lg mb-1">AI 每日小贴士：如何让回答更精准？</h4>
              <p className="text-indigo-700/80 text-sm">在提问时尝试指定角色，例如“作为一名资深数据分析师，请帮我分析...”，这能激活模型的专业领域知识。</p>
          </div>
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors z-10 whitespace-nowrap">
              查看更多技巧
          </button>
          
          {/* Decor */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-indigo-200/30 rounded-full blur-3xl" />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-200/30 rounded-full blur-3xl" />
      </div>
      
      {/* 新增：新品上架 & 更新 (Horizontal Scroll) */}
      <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Sparkles size={24} className="text-yellow-500 fill-yellow-500" /> 新品与更新
              </h3>
              <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-100"><ChevronLeft size={16} /></button>
                  <button className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-100"><ChevronRight size={16} /></button>
              </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {newArrivals.map((app, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-cyan-300 hover:shadow-md transition-all cursor-pointer">
                      <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center text-2xl border border-slate-100 flex-shrink-0">
                          {app.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                              <h4 className="font-bold text-slate-900 truncate">{app.name}</h4>
                              <span className="text-[10px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-bold border border-red-100">NEW</span>
                          </div>
                          <p className="text-xs text-slate-500 truncate">{app.desc}</p>
                      </div>
                      <button className="bg-slate-100 text-cyan-700 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-cyan-100">
                          试用
                      </button>
                  </div>
              ))}
          </div>
      </div>

      {/* Top Charts & Training */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="col-span-1 lg:col-span-2 bg-white rounded-[32px] p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">行内工具热榜</h3>
                <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-xs text-slate-600 font-medium cursor-pointer">总榜</span>
                    <span className="px-3 py-1 rounded-full bg-transparent text-xs text-slate-400 hover:text-slate-600 cursor-pointer">部门榜</span>
                </div>
            </div>
            <div className="flex flex-col gap-4">
                {topCharts.map((app) => (
                    <div key={app.rank} className="flex items-center gap-4 p-2 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer border border-transparent hover:border-slate-100">
                        <span className={`text-lg font-bold w-6 transition-colors ${app.rank <= 3 ? 'text-cyan-600' : 'text-slate-400'}`}>{app.rank}</span>
                        <div className="w-14 h-14 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center text-2xl shadow-sm">{app.icon}</div>
                        <div className="flex-1">
                            <h4 className="font-bold text-slate-900 text-sm">{app.name}</h4>
                            <p className="text-xs text-slate-500">{app.category}</p>
                        </div>
                        <button className="bg-slate-100 text-cyan-700 text-xs font-bold px-4 py-1.5 rounded-full hover:bg-cyan-600 hover:text-white transition-colors">打开</button>
                    </div>
                ))}
            </div>
         </div>
         <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-[32px] p-6 text-white relative overflow-hidden group shadow-lg shadow-blue-200">
             <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 blur-[60px] rounded-full"></div>
             <div className="relative z-10">
                 <h3 className="text-xl font-bold text-white mb-2">AI 培训中心</h3>
                 <p className="text-sm text-slate-300 mb-6">学习 Prompt 编写技巧，提升办公效率。</p>
                 <div className="w-full aspect-square rounded-2xl bg-white/5 border border-white/10 mb-6 flex items-center justify-center relative overflow-hidden shadow-inner backdrop-blur-sm">
                    <GraduationCap size={48} className="text-cyan-400 z-10" />
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop')] bg-cover opacity-20 mix-blend-overlay"></div>
                 </div>
                 <button className="w-full bg-white text-blue-900 font-bold py-3 rounded-full hover:bg-cyan-50 transition-colors shadow-md">开始学习</button>
             </div>
         </div>
      </div>
    </>
  );

  // 页面 2: 应用集市 (Market)
  const renderMarket = () => {
    // ... existing market code ...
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
        <div className="mt-8 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
           <div>
              <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">应用集市</h1>
              <p className="text-slate-500">发现更多金融科技创新工具，赋能业务增长。</p>
           </div>
           <div className="flex gap-3">
               <div className="relative">
                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                   <input type="text" placeholder="搜索工具..." value={marketSearchTerm} onChange={(e) => setMarketSearchTerm(e.target.value)} className="pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 transition-all w-48" />
               </div>
               <div className="relative">
                   <select value={marketSortBy} onChange={(e) => setMarketSortBy(e.target.value)} className="appearance-none pl-4 pr-10 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-cyan-500 text-slate-700 font-medium cursor-pointer">
                       <option value="popular">最热</option>
                       <option value="new">最新</option>
                       <option value="rating">评分</option>
                   </select>
                   <ArrowDownUp size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
               </div>
           </div>
        </div>

        {marketCategory === 'All' && !marketSearchTerm && (
            <div className="mb-10">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <TrendingUp size={16} className="text-cyan-600" /> 本周飙升
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {marketApps.filter(app => app.popular).slice(0, 3).map(app => (
                        <div key={app.id} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 text-white flex items-center gap-4 shadow-lg cursor-pointer hover:scale-[1.02] transition-transform">
                            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center text-2xl border border-white/10">{app.icon}</div>
                            <div className="flex-1">
                                <h4 className="font-bold text-lg mb-0.5">{app.name}</h4>
                                <div className="flex items-center gap-3 text-xs text-slate-300">
                                    <span className="flex items-center gap-1"><Star size={10} className="fill-yellow-400 text-yellow-400" /> {app.rating}</span>
                                    <span>{app.users} 用户</span>
                                </div>
                            </div>
                            <button className="bg-cyan-500 p-2 rounded-lg text-white hover:bg-cyan-400 transition-colors"><ArrowUpRight size={18} /></button>
                        </div>
                    ))}
                </div>
            </div>
        )}

        <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {categories.map(cat => (
            <button key={cat} onClick={() => setMarketCategory(cat)} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${marketCategory === cat ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>{cat === 'All' ? '全部' : cat}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredApps.map(app => (
            <div key={app.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-cyan-300 transition-all group cursor-pointer flex flex-col h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">{app.icon}</div>
                <div className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-cyan-600 transition-colors"><Bookmark size={20} /></div>
              </div>
              <div className="mb-4 flex-1">
                <span className="text-[10px] font-bold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-100 mb-2 inline-block">{app.category}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{app.name}</h3>
                <p className="text-sm text-slate-500 leading-snug mb-3">{app.desc}</p>
                <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1"><Users size={12} /> {app.users}</span>
                    <span className="flex items-center gap-1"><Star size={12} className="text-yellow-500" /> {app.rating}</span>
                </div>
              </div>
              <button className="w-full bg-slate-50 text-slate-700 font-bold py-2 rounded-xl hover:bg-cyan-600 hover:text-white transition-colors text-sm">查看详情</button>
            </div>
          ))}
        </div>
        
        {filteredApps.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <Search size={48} className="mb-4 opacity-20" />
                <p>未找到相关工具</p>
            </div>
        )}
      </div>
    );
  };

  // 页面 3: 我的工具 (MyApps)
  const renderMyApps = () => {
    // ... existing my apps code ...
    return (
      <div className="animate-fade-in-up">
       <div className="mt-8 mb-8 flex items-end justify-between">
           <div>
             <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">我的工具</h1>
             <p className="text-slate-500">管理您的常用工具、文件夹与收藏。</p>
           </div>
           <div className="flex items-center gap-3">
               <div className="bg-white p-1 rounded-xl border border-slate-200 flex">
                   <button onClick={() => setMyAppsView('grid')} className={`p-2 rounded-lg transition-all ${myAppsView === 'grid' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}><GridIcon size={20} /></button>
                   <button onClick={() => setMyAppsView('list')} className={`p-2 rounded-lg transition-all ${myAppsView === 'list' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}><List size={20} /></button>
               </div>
               <button className="flex items-center gap-2 bg-slate-900 hover:bg-blue-600 text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-slate-200"><FolderPlus size={18} /> 新建文件夹</button>
           </div>
       </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-100 p-5 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-cyan-600 shadow-sm"><Activity size={24} /></div>
                <div>
                    <p className="text-xs font-bold text-cyan-800 uppercase tracking-wider">本周节省时间</p>
                    <h3 className="text-2xl font-black text-slate-900">4.5 <span className="text-sm font-medium text-slate-500">小时</span></h3>
                </div>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600"><Zap size={24} /></div>
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">高频使用</p>
                    <h3 className="text-lg font-bold text-slate-900">AI 翻译官</h3>
                </div>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600"><LayoutGrid size={24} /></div>
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">已启用工具</p>
                    <h3 className="text-2xl font-black text-slate-900">12 <span className="text-sm font-medium text-slate-500">个</span></h3>
                </div>
            </div>
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">工作区</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {myFolders.map(folder => (
                <div key={folder.id} className="bg-white border border-slate-200 p-5 rounded-3xl hover:border-cyan-400 hover:shadow-md transition-all cursor-pointer group">
                    <div className="flex items-center justify-between mb-4">
                         <div className="flex items-center gap-3">
                             <div className="text-yellow-500 fill-yellow-500"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-400"><path d="M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"/></svg></div>
                             <h3 className="font-bold text-slate-900 text-lg">{folder.name}</h3>
                         </div>
                         <MoreHorizontal size={20} className="text-slate-400 hover:text-slate-600" />
                    </div>
                    <div className="flex items-center gap-2 pl-1">
                        {folder.apps.map((app, i) => (
                             <div key={i} className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-sm" title={app.name}>{app.icon || app.desc?.slice(0,1)}</div>
                        ))}
                        <span className="text-xs text-slate-400 font-medium ml-1">+{folder.count}</span>
                    </div>
                </div>
            ))}
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2"><Star size={20} className="text-yellow-500 fill-yellow-500" /> 收藏工具</h2>
        
        {myAppsView === 'list' ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <div className="col-span-5 pl-2">工具名称</div>
                    <div className="col-span-2">类别</div>
                    <div className="col-span-2">版本</div>
                    <div className="col-span-3 text-right pr-2">状态</div>
                </div>
                {topCharts.map((app, index) => (
                    <div key={index} className="grid grid-cols-12 gap-4 p-4 border-b border-slate-100 last:border-0 hover:bg-blue-50/50 transition-colors items-center group">
                        <div className="col-span-5 flex items-center gap-4 pl-2">
                            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xl shadow-sm">{app.icon}</div>
                            <h3 className="font-bold text-slate-900">{app.name}</h3>
                        </div>
                        <div className="col-span-2"><span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{app.category}</span></div>
                        <div className="col-span-2"><span className="text-xs font-mono text-slate-400">{app.version || 'v1.0'}</span></div>
                        <div className="col-span-3 flex justify-end gap-3 pr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button className="text-slate-400 hover:text-slate-600"><Settings size={18} /></button>
                             <button className="bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-blue-600">打开</button>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {topCharts.map((app, index) => (
                    <div key={index} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-cyan-300 hover:shadow-lg transition-all cursor-pointer relative group">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl border border-slate-100">{app.icon}</div>
                            <button className="text-slate-300 hover:text-yellow-500"><Star size={20} fill="currentColor" className="text-yellow-500" /></button>
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">{app.name}</h3>
                        <p className="text-xs text-slate-500 mb-4">{app.category}</p>
                        <div className="grid grid-cols-2 gap-2 mt-auto">
                            <button className="bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold py-2 rounded-lg transition-colors">设置</button>
                            <button className="bg-cyan-50 hover:bg-cyan-100 text-cyan-700 text-xs font-bold py-2 rounded-lg transition-colors">打开</button>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    );
  };

  // 页面 4: 资讯动态 (News)
  const renderNews = () => {
      // ... existing news code ...
      const categories = ['All', '监管政策', '行内动态', '技术前沿'];
      const filteredNews = newsCategory === 'All' ? newsItems.filter(n => !n.featured) : newsItems.filter(n => n.tag === newsCategory && !n.featured);
      const featuredNews = newsItems.find(n => n.featured);

      return (
        <div className="animate-fade-in-up">
           <div className="mt-8 mb-6">
               <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">资讯动态</h1>
               <p className="text-slate-500">掌握行业前沿，洞察金融科技趋势。</p>
           </div>
           
           <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              {categories.map(cat => (
                <button key={cat} onClick={() => setNewsCategory(cat)} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${newsCategory === cat ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>{cat === 'All' ? '全部' : cat}</button>
              ))}
           </div>

           {featuredNews && (newsCategory === 'All' || newsCategory === featuredNews.tag) && (
               <div className="mb-10 relative w-full h-[400px] rounded-3xl overflow-hidden group shadow-xl cursor-pointer">
                   <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${featuredNews.img})` }} />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                   <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full md:w-3/4">
                       <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold rounded mb-4">今日头条</span>
                       <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">{featuredNews.title}</h2>
                       <p className="text-slate-200 text-lg line-clamp-2 mb-6">{featuredNews.summary}</p>
                       <div className="flex items-center gap-4 text-slate-300 text-sm">
                           <span>{featuredNews.date}</span>
                           <span className="flex items-center gap-1"><MessageSquare size={16} /> 12</span>
                       </div>
                   </div>
               </div>
           )}

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 flex flex-col gap-6">
                   {filteredNews.map(news => (
                       <div key={news.id} className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer group relative">
                           <button className="absolute top-6 right-6 text-slate-300 hover:text-cyan-600 transition-colors z-10 bg-white/50 backdrop-blur-sm p-1 rounded-full"><Bookmark size={20} /></button>
                           <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0 relative">
                               <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${news.img})` }} />
                           </div>
                           <div className="flex flex-col justify-between flex-1 py-1">
                               <div>
                                   <div className="flex items-center gap-3 mb-2">
                                       <span className={`text-[10px] font-bold px-2 py-1 rounded border ${news.tag === '监管政策' ? 'bg-red-50 text-red-600 border-red-100' : news.tag === '行内动态' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-purple-50 text-purple-600 border-purple-100'}`}>{news.tag}</span>
                                       <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12} /> {news.date}</span>
                                   </div>
                                   <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-cyan-700 transition-colors line-clamp-2">{news.title}</h3>
                                   <p className="text-slate-500 text-sm mt-2 line-clamp-2">{news.summary}</p>
                               </div>
                               <div className="flex items-center justify-between mt-4 md:mt-0">
                                   <div className="flex items-center text-sm font-bold text-slate-400 group-hover:text-cyan-600 transition-colors">阅读更多 <ArrowUpRight size={16} className="ml-1" /></div>
                                   <div className="flex gap-3 text-slate-400"><Share2 size={16} className="hover:text-slate-600" /></div>
                               </div>
                           </div>
                       </div>
                   ))}
               </div>

               <div className="flex flex-col gap-8">
                   <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                       <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Calendar size={20} className="text-cyan-600" /> 近期活动</h3>
                       <div className="flex flex-col gap-4">
                           {upcomingEvents.map((event, idx) => (
                               <div key={idx} className="flex gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                                   <div className="flex-shrink-0 w-12 h-12 bg-cyan-50 text-cyan-700 rounded-xl flex flex-col items-center justify-center font-bold text-xs border border-cyan-100">
                                       <span>{event.date.split(' ')[0].split('月')[1].replace('日','')}</span>
                                       <span className="text-[10px] opacity-60">日</span>
                                   </div>
                                   <div>
                                       <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{event.title}</h4>
                                       <p className="text-xs text-slate-500 mt-1">{event.date.split(' ')[1]} · {event.loc}</p>
                                       <span className="inline-block mt-1 text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{event.type}</span>
                                   </div>
                               </div>
                           ))}
                       </div>
                       <button className="w-full mt-4 text-xs font-bold text-cyan-600 hover:text-cyan-700 bg-cyan-50 py-2 rounded-xl transition-colors">查看全部日历</button>
                   </div>

                   <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                       <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Tag size={20} className="text-slate-400" /> 热门话题</h3>
                       <div className="flex flex-wrap gap-2">
                           {['生成式AI', '数据安全', '信创', '低代码', '跨境支付', '隐私计算', '数字人民币'].map(tag => (
                               <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-full border border-slate-100 hover:bg-cyan-50 hover:text-cyan-700 hover:border-cyan-100 cursor-pointer transition-colors">#{tag}</span>
                           ))}
                       </div>
                   </div>
               </div>
           </div>
        </div>
      );
  };

  // 新增：个人中心 (Profile)
  const renderProfile = () => (
    <div className="animate-fade-in-up">
       {/* Profile Header */}
       <div className="relative mb-20">
          <div className="h-48 w-full bg-gradient-to-r from-cyan-600 to-blue-800 rounded-3xl shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
          </div>
          <div className="absolute -bottom-12 left-10 flex items-end gap-6">
             <div className="w-32 h-32 rounded-full bg-white p-1 shadow-xl">
                <div className="w-full h-full rounded-full bg-slate-200 flex items-center justify-center text-4xl text-slate-500 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop" alt="User" className="w-full h-full object-cover" />
                </div>
             </div>
             <div className="mb-2">
                <h1 className="text-3xl font-black text-slate-900">李明</h1>
                <p className="text-slate-500 font-medium">金融科技部 · 高级数据分析师</p>
             </div>
          </div>
          <div className="absolute -bottom-12 right-10 flex gap-3 mb-2">
              <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">编辑资料</button>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-600 transition-colors flex items-center gap-2"><LogOut size={16} /> 登出</button>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Info & Stats */}
          <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">个人信息</h3>
                  <div className="space-y-4 text-sm">
                      <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="text-slate-400">工号</span>
                          <span className="font-mono font-medium text-slate-700">89002</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="text-slate-400">邮箱</span>
                          <span className="font-medium text-slate-700">liming@bank.com</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="text-slate-400">入职日期</span>
                          <span className="font-medium text-slate-700">2021-03-15</span>
                      </div>
                      <div className="flex justify-between">
                          <span className="text-slate-400">直属领导</span>
                          <span className="font-medium text-slate-700">王总监</span>
                      </div>
                  </div>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-blue-900 p-6 rounded-3xl text-white shadow-lg">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><Activity size={20} /> 本月效能</h3>
                  <div className="space-y-6">
                      <div>
                          <div className="flex justify-between text-sm mb-1 opacity-80">
                              <span>工具使用时长</span>
                              <span>42 小时</span>
                          </div>
                          <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                              <div className="bg-cyan-400 h-full w-[75%]"></div>
                          </div>
                      </div>
                      <div>
                          <div className="flex justify-between text-sm mb-1 opacity-80">
                              <span>节省工时预估</span>
                              <span>12.5 小时</span>
                          </div>
                          <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                              <div className="bg-green-400 h-full w-[45%]"></div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>

          {/* Right Column: API Keys, Permissions, Logs */}
          <div className="lg:col-span-2 space-y-6">
              {/* API Keys Section */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-slate-900 flex items-center gap-2"><Key size={20} className="text-cyan-600"/> API 密钥管理</h3>
                      <button className="text-xs font-bold text-cyan-600 bg-cyan-50 px-3 py-1 rounded-lg hover:bg-cyan-100 transition-colors">申请新密钥</button>
                  </div>
                  <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-500 uppercase">Risk_Scanner_v2</span>
                              <span className="font-mono text-sm text-slate-700">sk-8921********9921</span>
                          </div>
                          <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">活跃</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-500 uppercase">Data_Export_API</span>
                              <span className="font-mono text-sm text-slate-700">sk-1102********3312</span>
                          </div>
                          <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">已过期</span>
                      </div>
                  </div>
              </div>

              {/* Permissions Section */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">我的权限</h3>
                  <div className="flex flex-wrap gap-2">
                      {['高级数据访问', '模型调用权限: Level 3', '跨部门协作', 'API 开发者'].map(tag => (
                          <span key={tag} className="px-3 py-1.5 bg-slate-50 text-slate-600 text-xs font-medium rounded-lg border border-slate-100 flex items-center gap-1">
                              <ShieldCheck size={14} className="text-cyan-600"/> {tag}
                          </span>
                      ))}
                  </div>
              </div>
          </div>
       </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden selection:bg-cyan-500 selection:text-white">
      
      {/* 1. 左侧玻璃态导航栏 (Sidebar) */}
      <aside className="w-24 flex-shrink-0 flex flex-col items-center py-8 z-50 bg-white/80 backdrop-blur-xl border-r border-slate-200 relative shadow-sm">
        <div className="mb-10 p-3 rounded-2xl bg-gradient-to-br from-cyan-600 to-blue-800 shadow-lg shadow-cyan-500/20">
          <Cpu size={28} className="text-white" />
        </div>
        <nav className="flex-1 w-full flex flex-col items-center gap-6">
          <SidebarIcon icon={<Compass size={24} />} label="探索" active={activeTab === 'Discovery'} onClick={() => setActiveTab('Discovery')} />
          <SidebarIcon icon={<LayoutGrid size={24} />} label="应用集市" active={activeTab === 'Market'} onClick={() => setActiveTab('Market')} />
          <SidebarIcon icon={<Heart size={24} />} label="我的工具" active={activeTab === 'MyApps'} onClick={() => setActiveTab('MyApps')} />
          <SidebarIcon icon={<Newspaper size={24} />} label="资讯动态" active={activeTab === 'News'} onClick={() => setActiveTab('News')} count={2} />
        </nav>
        <div className="mt-auto">
          <div 
            onClick={() => setActiveTab('Profile')} 
            className={`w-10 h-10 rounded-full bg-gradient-to-tr from-slate-200 to-slate-300 transition-all cursor-pointer relative group flex items-center justify-center overflow-hidden ${activeTab === 'Profile' ? 'ring-4 ring-cyan-500/50 border-transparent' : 'border-2 border-slate-200 hover:border-cyan-600'}`}
          >
             {activeTab !== 'Profile' ? (
                 <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop" alt="User" className="w-full h-full object-cover" />
             ) : (
                 <User size={20} className="text-slate-600" />
             )}
             
             {/* Tooltip for Profile */}
             <div className="absolute left-14 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-50">
                个人中心
             </div>
          </div>
        </div>
      </aside>

      {/* Main Scrollable Content */}
      <main className="flex-1 relative overflow-y-auto scrollbar-hide">
        
        {/* Top Bar */}
        <header className="sticky top-0 z-40 px-8 py-5 flex items-center justify-between bg-slate-50/90 backdrop-blur-lg border-b border-slate-200 transition-colors">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 select-none">
              <span className="text-2xl font-black text-slate-900 tracking-tighter">金融科技</span>
              <span className="h-4 w-[1.5px] bg-slate-300 rounded-full mx-1"></span>
              <span className="text-sm font-bold text-cyan-700 tracking-wide bg-cyan-50 px-2 py-0.5 rounded-md border border-cyan-100">
                AI 工具商店
              </span>
            </div>
            <div className={`flex items-center gap-3 bg-white px-4 py-3 rounded-xl border transition-all duration-300 ${searchFocused ? 'w-96 border-cyan-600 shadow-lg shadow-cyan-500/10 ring-2 ring-cyan-100' : 'w-64 border-slate-200 shadow-sm'}`}>
              <Search size={18} className={`transition-colors ${searchFocused ? 'text-cyan-600' : 'text-slate-400'}`} />
              <input type="text" placeholder="搜索报表、合规工具、助手..." className="bg-transparent border-none outline-none text-sm w-full text-slate-900 placeholder-slate-400" onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-slate-200 transition-colors">
              <Bell size={20} className="text-slate-500" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="px-8 pb-20">
          {activeTab === 'Discovery' && renderDiscovery()}
          {activeTab === 'Market' && renderMarket()}
          {activeTab === 'MyApps' && renderMyApps()}
          {activeTab === 'News' && renderNews()}
          {activeTab === 'Profile' && renderProfile()}
        </div>

        {/* FAB */}
        <button className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-full flex items-center justify-center shadow-xl shadow-cyan-600/30 hover:scale-110 transition-transform z-50 group border-2 border-white">
           <Zap size={24} className="text-white fill-white" />
           <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">呼叫 IT 支持</span>
        </button>

      </main>
    </div>
  );
};

const SidebarIcon = ({ icon, label, active, onClick, count }) => (
  <div onClick={onClick} className={`relative w-12 h-12 flex items-center justify-center rounded-2xl cursor-pointer transition-all duration-300 group ${active ? 'bg-gradient-to-br from-cyan-600 to-blue-600 shadow-lg shadow-blue-500/30 text-white' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'}`}>
    {icon}
    {count && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
    <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-700 z-50 shadow-lg">{label}</span>
  </div>
);

export default AppStoreUI;