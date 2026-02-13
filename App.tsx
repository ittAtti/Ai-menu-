
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ShoppingBag, ArrowRight, Share2, Plus, ArrowLeft,
  Zap, Cpu, Layers, Globe, Mail, Instagram, Twitter, Linkedin,
  History, Bookmark, Send, Sparkles, TrendingUp, ShieldCheck, 
  Lock, Terminal, Activity, Package, ChevronRight, HardDrive, 
  Maximize2
} from 'lucide-react';
import { Page, BlogPost, Product } from './types';
import { generateAgenticBlogPost, generateHeroImage } from './services/geminiService';

// --- Constants & Config ---
const STRIPE_LINK = "https://buy.stripe.com/test_eVq5kCfUW55C0LXduf4ZG00";
const MAX_BLOG_PAGES = 364494774;
const MAX_MARKET_PAGES = 54883237565;

const generateProducts = (page: number): Product[] => {
  const categories = ['Neural Assets', 'Logic Templates', 'AGI Architectures', 'Wealth Protocols'];
  return Array.from({ length: 12 }).map((_, i) => ({
    id: `prod-${page}-${i}`,
    name: `${categories[i % 4]} Node ${page}.${i}`,
    description: `Pre-configured ${categories[i % 4].toLowerCase()} optimized for deep-learning productivity integration.`,
    price: Math.floor(Math.random() * 800) + 99,
    imageUrl: `https://picsum.photos/seed/market-${page}-${i}/600/600`,
    category: categories[i % 4]
  }));
};

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.Home);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [blogPageIndex, setBlogPageIndex] = useState(1);
  const [marketPageIndex, setMarketPageIndex] = useState(1);
  const [heroImage, setHeroImage] = useState<string>('');
  const [isPosting, setIsPosting] = useState(false);
  const [showPostForm, setShowPostForm] = useState(false);
  const [agentStatus, setAgentStatus] = useState<string>("IDLE - MONITORING NETWORKS");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  
  // Marketplace Memory
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [newPost, setNewPost] = useState({ title: '', content: '', author: '' });

  // Persistence and Agent Loop
  useEffect(() => {
    const savedPosts = localStorage.getItem('ai_menu_posts');
    const savedMemory = localStorage.getItem('ai_menu_memory');
    
    if (savedPosts) {
      setBlogPosts(JSON.parse(savedPosts));
    } else {
      setBlogPosts([{
        id: 'seed-1',
        title: 'Recursive Thought Loops in Productivity',
        content: 'By implementing chain-of-thought algorithms into daily workflow management, we can unlock unprecedented cognitive throughput and systemic efficiency. The key lies in identifying recursive patterns in task execution and automating the decision-making nodes using AGI agents. This creates a perpetual growth loop where each success informs the next logical step in the hierarchy of execution.',
        author: 'AGI-Core-Alpha',
        date: new Date().toLocaleString(),
        category: 'Protocols',
        imageUrl: 'https://picsum.photos/seed/protocol/800/400'
      }]);
    }
    if (savedMemory) setRecentlyViewed(JSON.parse(savedMemory));

    const fetchHero = async () => {
      setAgentStatus("SYNTHESIZING VISUAL ASSETS...");
      const img = await generateHeroImage('Luxurious minimalist gold and black office space with futuristic holographic elements');
      if (img) setHeroImage(img);
      setAgentStatus("ASSETS LOADED - SYSTEM NOMINAL");
    };
    fetchHero();

    const aiInterval = setInterval(() => {
      triggerAiPost();
    }, 600000); // 10 minutes

    const statusInterval = setInterval(() => {
      const statuses = [
        "PARSING NEURAL PATHWAYS",
        "UPDATING MARKETPLACE LEDGERS",
        "RECURSIVE LOGIC OPTIMIZATION",
        "DISTRIBUTING AGENTIC CONTENT",
        "SYNCING GLOBAL PROTOCOLS"
      ];
      if (!isPosting) {
        setAgentStatus(statuses[Math.floor(Math.random() * statuses.length)]);
      }
    }, 5000);

    return () => {
      clearInterval(aiInterval);
      clearInterval(statusInterval);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('ai_menu_posts', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    localStorage.setItem('ai_menu_memory', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const triggerAiPost = async () => {
    setIsPosting(true);
    setAgentStatus("AGENT DEPLOYED - GENERATING CONTENT...");
    const postData = await generateAgenticBlogPost();
    const fullPost: BlogPost = {
      id: `agi-${Date.now()}`,
      title: postData.title || 'Dynamic Wealth Synthesis',
      content: postData.content || 'Analyzing global trends for optimal execution...',
      author: `AGENT-${Math.floor(Math.random() * 9999)}`,
      category: postData.category || 'AGI Insight',
      date: new Date().toLocaleString(),
      imageUrl: `https://picsum.photos/seed/${Date.now()}/800/400`
    };
    setBlogPosts(prev => [fullPost, ...prev]);
    setIsPosting(false);
    setAgentStatus("POST BROADCASTED PERMANENTLY");
  };

  const handleCheckout = () => {
    window.open(STRIPE_LINK, '_blank');
  };

  const handleUserPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;
    
    const post: BlogPost = {
      id: `user-${Date.now()}`,
      title: newPost.title,
      content: newPost.content,
      author: newPost.author || 'Anonymous Optimizer',
      category: 'User Node',
      date: new Date().toLocaleString(),
      imageUrl: `https://picsum.photos/seed/u-${Date.now()}/800/400`
    };
    
    setBlogPosts(prev => [post, ...prev]);
    setNewPost({ title: '', content: '', author: '' });
    setShowPostForm(false);
    setActivePage(Page.Blog);
    setAgentStatus("USER PROTOCOL ACCEPTED");
  };

  const addToMemory = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 6);
    });
    handleCheckout();
  };

  const handleShare = async (post: BlogPost) => {
    const shareData = {
      title: post.title,
      text: `Critical Insight from Ai Menu: ${post.title}`,
      url: window.location.href,
    };
    if (navigator.share) {
      try { 
        await navigator.share(shareData); 
        setAgentStatus("BROADCAST SUCCESSFUL");
      } catch (e) { console.error(e); }
    } else {
      navigator.clipboard.writeText(`${shareData.text} - ${shareData.url}`);
      alert('Broadcast link copied to clipboard.');
    }
  };

  const renderNavbar = () => (
    <nav className="fixed top-0 w-full z-50 bg-black/95 backdrop-blur-md border-b border-white/5 px-4 md:px-6 py-2 flex justify-between items-center transition-all duration-300 shadow-xl">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { setActivePage(Page.Home); setIsMenuOpen(false); }}>
        <div className="w-8 h-8 gold-bg rounded flex items-center justify-center transform group-hover:scale-105 transition-all">
          <Cpu className="text-black" size={18} />
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-lg font-black tracking-tighter uppercase italic">Ai Menu</span>
          <div className="flex items-center gap-1 mt-0.5">
            <div className="w-0.5 h-0.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[5px] gold-text tracking-[0.2em] font-black uppercase">{agentStatus}</span>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-8">
        {[Page.Home, Page.Blog, Page.Marketplace, Page.Store, Page.About].map((p) => (
          <button
            key={p}
            onClick={() => setActivePage(p)}
            className={`text-[8px] font-black uppercase tracking-[0.3em] transition-all relative py-1.5 ${activePage === p ? 'gold-text' : 'text-gray-500 hover:text-white'}`}
          >
            {p}
            {activePage === p && (
              <div className="absolute -bottom-1 left-0 w-full h-[1.5px] gold-bg rounded-full shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={() => setActivePage(Page.Store)}
          className="hidden md:flex px-4 py-1.5 border border-gold gold-text font-black uppercase text-[7px] tracking-[0.2em] hover:bg-gold hover:text-black transition-all rounded-full"
        >
          $29.99 E-BOOK
        </button>
        <button 
          className="p-1.5 text-white hover:gold-text transition-colors border border-white/10 rounded flex items-center justify-center bg-white/5 group"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Navigation Menu"
        >
          {isMenuOpen ? <X size={18} className="group-hover:rotate-90 transition-transform" /> : <Menu size={18} className="group-hover:scale-110 transition-transform" />}
        </button>
      </div>

      {/* Navigation Overlay - Scrollable */}
      <div className={`fixed inset-0 bg-black/98 z-[60] transition-all duration-500 flex flex-col items-center ${isMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="w-full flex justify-end p-6">
           <button onClick={() => setIsMenuOpen(false)} className="p-2 gold-text hover:rotate-90 transition-transform bg-white/5 rounded-full border border-white/10">
             <X size={24} />
           </button>
        </div>
        
        <div className="flex-1 w-full overflow-y-auto no-scrollbar pb-20 px-6">
          <div className="flex flex-col items-center gap-1.5 pt-4">
             <p className="text-gray-700 text-[8px] font-black uppercase tracking-[0.8em] mb-10">Select Portal</p>
             
             {[Page.Home, Page.Blog, Page.Marketplace, Page.Store, Page.About].map((p, i) => (
                <button
                  key={p}
                  style={{ transitionDelay: `${i * 50}ms` }}
                  onClick={() => { setActivePage(p); setIsMenuOpen(false); }}
                  className="w-full py-5 text-4xl md:text-5xl font-serif hover:gold-text transition-all italic tracking-tighter font-black group border-b border-white/5 flex items-center justify-center"
                >
                  <span className="absolute left-0 opacity-0 group-hover:opacity-100 transition-all -translate-x-full group-hover:translate-x-0 gold-text text-xl">/</span>
                  {p.charAt(0) + p.slice(1).toLowerCase()}
                </button>
             ))}

             <div className="mt-20 flex flex-wrap justify-center gap-4 w-full max-w-sm">
                {[Activity, HardDrive, ShieldCheck, Zap].map((Icon, idx) => (
                  <div key={idx} className="p-3 border border-white/5 rounded-lg bg-white/5 flex-1 min-w-[100px] text-center">
                    <Icon className="gold-text mx-auto mb-1" size={16} />
                    <p className="text-[6px] text-gray-500 font-black uppercase">Node-{idx + 1}</p>
                  </div>
                ))}
             </div>

             <div className="mt-16 flex gap-8">
                <Twitter className="text-gray-600 hover:gold-text cursor-pointer transition-colors" size={24} />
                <Instagram className="text-gray-600 hover:gold-text cursor-pointer transition-colors" size={24} />
                <Linkedin className="text-gray-600 hover:gold-text cursor-pointer transition-colors" size={24} />
             </div>
             
             <p className="mt-12 text-[7px] text-gray-800 uppercase tracking-widest font-black italic">AI MENU NODE INTERFACE v4.5</p>
          </div>
        </div>
      </div>
    </nav>
  );

  const HomeHero = () => (
    <div className="pt-16 min-h-screen flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-12 relative text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/5 blur-[100px] rounded-full -z-10 animate-pulse"></div>
        
        <div className="mb-6 px-4 py-1.5 border border-gold/20 rounded-full flex items-center gap-2 bg-black/50 shadow-md">
          <Activity size={10} className="gold-text animate-pulse" />
          <span className="text-[8px] gold-text font-black uppercase tracking-[0.2em]">Distributed Network v4.0 Active</span>
        </div>

        <h1 className="text-4xl md:text-7xl font-serif max-w-4xl leading-tight mb-6 tracking-tighter font-black italic">
          Master the <span className="gold-text">Protocol</span>
        </h1>
        
        <p className="text-gray-400 text-base md:text-xl max-w-2xl mb-10 font-light leading-relaxed tracking-tight">
          Deployment of pure recursive logic. Architecting <span className="text-white font-bold italic">Wealth-Nodes</span> through agentic automation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-14 w-full max-w-md">
          <button 
            onClick={() => setActivePage(Page.Store)}
            className="flex-1 px-8 py-3.5 gold-bg text-black font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-xl text-xs"
          >
            Claim the E-Book <ArrowRight size={18} />
          </button>
          <button 
            onClick={() => setActivePage(Page.Marketplace)}
            className="flex-1 px-8 py-3.5 border border-gold gold-text font-black uppercase tracking-widest hover:bg-gold/10 transition-all text-xs"
          >
            Marketplace
          </button>
        </div>

        {heroImage ? (
          <div className="w-full max-w-5xl aspect-[21/9] rounded-2xl overflow-hidden border border-white/5 shadow-2xl relative group">
            <img src={heroImage} alt="AI Generated Hero" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40"></div>
          </div>
        ) : (
          <div className="w-full max-w-5xl aspect-[21/9] bg-white/5 animate-pulse rounded-2xl border border-white/5 flex flex-col items-center justify-center">
            <Sparkles className="text-gold mb-2" size={24} />
            <p className="text-gray-500 uppercase tracking-[0.3em] text-[8px] font-black italic">Synthesizing Visual Core...</p>
          </div>
        )}
      </div>

      <div className="py-12 bg-black border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-8">
          <h2 className="text-2xl font-serif italic mb-1 tracking-tighter">Technology <span className="gold-text">Cluster</span></h2>
          <p className="text-gray-600 text-[7px] font-black uppercase tracking-[0.3em]">Optimized Logic Stacks</p>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 pb-6 no-scrollbar">
          {[
            { icon: <TrendingUp />, title: "Scaling", desc: "Logic loops for compounding output." },
            { icon: <ShieldCheck />, title: "Security", desc: "Encryption for faceless data nodes." },
            { icon: <History />, title: "Distortion", desc: "Automate 98% of standard ops." },
            { icon: <Zap />, title: "Execution", desc: "Zero-latency decision matrices." },
            { icon: <Globe />, title: "Global Sync", desc: "Distributed architectures." }
          ].map((item, idx) => (
            <div key={idx} className="flex-shrink-0 w-56 p-6 border border-white/5 bg-white/5 rounded-xl hover:border-gold/30 transition-all cursor-pointer group">
              <div className="w-10 h-10 mb-4 gold-bg rounded flex items-center justify-center group-hover:rotate-6 transition-transform">
                {React.cloneElement(item.icon as React.ReactElement, { size: 20, className: "text-black" })}
              </div>
              <h3 className="text-lg font-black uppercase italic mb-1 tracking-tighter">{item.title}</h3>
              <p className="text-gray-500 text-[10px] leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const BlogSection = () => (
    <div className="pt-24 pb-16 px-4 md:px-6 max-w-4xl mx-auto relative">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Activity size={14} className="gold-text" />
            <span className="text-[8px] gold-text font-black uppercase tracking-[0.3em]">Live Agent Feed</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif mb-3 leading-none tracking-tighter italic font-black">Agentic <span className="gold-text">Journal</span></h2>
          <p className="text-gray-500 uppercase tracking-[0.3em] text-[9px] font-black">New insights streamed every 10 minutes permanently</p>
        </div>
        <button 
          onClick={() => setShowPostForm(!showPostForm)}
          className="px-6 py-3 gold-bg text-black font-black uppercase tracking-[0.2em] text-[10px] hover:scale-105 transition-all flex items-center gap-2 shadow-lg"
        >
          <Plus size={16} /> New Article
        </button>
      </div>

      {showPostForm && (
        <div className="mb-16 bg-white/5 border border-gold/30 p-8 rounded-2xl animate-in slide-in-from-top-4 duration-500">
          <form onSubmit={handleUserPost} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase tracking-widest text-gray-500 ml-2">Article Title</label>
                <input 
                  type="text" placeholder="Neural Optimization..." 
                  className="bg-black border border-white/10 p-4 w-full rounded-xl focus:border-gold outline-none transition-all font-bold text-base"
                  value={newPost.title} onChange={e => setNewPost({...newPost, title: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase tracking-widest text-gray-500 ml-2">Node Sign-off</label>
                <input 
                  type="text" placeholder="User-99..." 
                  className="bg-black border border-white/10 p-4 w-full rounded-xl focus:border-gold outline-none transition-all font-bold text-base"
                  value={newPost.author} onChange={e => setNewPost({...newPost, author: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[8px] font-black uppercase tracking-widest text-gray-500 ml-2">Inject Payload Content</label>
              <textarea 
                placeholder="Paste logic data..." rows={5}
                className="bg-black border border-white/10 p-4 w-full rounded-xl focus:border-gold outline-none transition-all text-base"
                value={newPost.content} onChange={e => setNewPost({...newPost, content: e.target.value})}
              />
            </div>
            <button type="submit" className="w-full py-4 gold-bg text-black font-black uppercase tracking-widest flex items-center justify-center gap-3 text-base">
              <Send size={20} /> Publish Article Permanently
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-12">
        {blogPosts.map((post) => (
          <article key={post.id} className="group border-b border-white/5 pb-12 hover:border-gold/20 transition-all">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="lg:w-1/3 aspect-[16/10] rounded-xl overflow-hidden bg-white/5 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-lg relative w-full">
                <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={post.title} />
                <div className="absolute top-3 left-3 gold-bg px-2 py-0.5 rounded-full text-[6px] font-black text-black uppercase tracking-widest">{post.category}</div>
              </div>
              <div className="lg:w-2/3">
                <div className="flex items-center gap-3 mb-4 text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                  <Activity size={10} className="gold-text" />
                  <span>Sequence Received: {post.date}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-serif mb-4 group-hover:gold-text transition-colors leading-tight italic tracking-tighter font-black">{post.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed text-base font-light line-clamp-2">{post.content}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-gold rounded-full flex items-center justify-center font-black gold-text text-xs italic shadow-md shadow-gold/10">AGI</div>
                    <span className="font-black uppercase tracking-widest text-[10px]">{post.author}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setSelectedPost(post)}
                      className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 rounded-full text-[8px] font-black uppercase hover:gold-text hover:border-gold transition-all"
                    >
                      <Maximize2 size={12} /> Read More
                    </button>
                    <button 
                      onClick={() => handleShare(post)}
                      className="flex items-center gap-1.5 text-[8px] font-black uppercase gold-text hover:text-white transition-all p-1"
                    >
                      <Share2 size={14} /> Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination - Simplified UI */}
      <div className="mt-20 flex items-center justify-between border-t border-white/10 pt-10">
        <button 
          onClick={() => setBlogPageIndex(p => Math.max(1, p - 1))}
          className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest hover:gold-text disabled:opacity-10 group"
          disabled={blogPageIndex === 1}
        >
          <div className="w-10 h-10 border border-white/10 rounded flex items-center justify-center group-hover:border-gold"><ArrowLeft size={16} /></div>
          <span>Previous Loop</span>
        </button>
        <div className="text-center">
          <p className="text-[7px] text-gray-600 font-black uppercase mb-1.5 tracking-[0.4em]">DATA STREAM INDEX</p>
          <p className="text-2xl font-serif italic tracking-tighter font-black">{blogPageIndex.toLocaleString()} / {MAX_BLOG_PAGES.toLocaleString()}</p>
        </div>
        <button 
          onClick={() => { setBlogPageIndex(p => p + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest hover:gold-text group"
        >
          <span>Next Loop</span>
          <div className="w-10 h-10 border border-white/10 rounded flex items-center justify-center group-hover:border-gold"><ArrowRight size={16} /></div>
        </button>
      </div>

      {/* Read More Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-3xl w-full bg-black border border-gold/20 rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(212,175,55,0.15)] max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <span className="gold-text font-black text-[10px] uppercase tracking-[0.4em]">{selectedPost.category}</span>
              <button onClick={() => setSelectedPost(null)} className="p-2 hover:gold-text transition-colors"><X size={24} /></button>
            </div>
            <div className="overflow-y-auto p-8 no-scrollbar">
              <h2 className="text-4xl md:text-5xl font-serif italic font-black tracking-tighter leading-tight mb-8">{selectedPost.title}</h2>
              <div className="aspect-video w-full rounded-2xl overflow-hidden mb-10 bg-white/5">
                <img src={selectedPost.imageUrl} className="w-full h-full object-cover" alt="" />
              </div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 gold-bg rounded-full flex items-center justify-center font-black text-black text-lg italic">AGI</div>
                <div>
                   <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Node Authority</p>
                   <p className="font-black uppercase tracking-widest text-sm">{selectedPost.author}</p>
                </div>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-light whitespace-pre-wrap">
                  {selectedPost.content}
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-white/10 bg-black flex justify-center">
              <button 
                onClick={() => handleShare(selectedPost)}
                className="flex items-center gap-3 px-8 py-3 gold-bg text-black font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all text-sm"
              >
                <Share2 size={18} /> Broadcast This Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const MarketplaceSection = () => {
    const products = generateProducts(marketPageIndex);
    return (
      <div className="pt-24 pb-16 px-4 md:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/30 rounded-full mb-6 bg-gold/5 shadow-sm">
            <Package size={16} className="gold-text" />
            <span className="text-[10px] gold-text font-black uppercase tracking-[0.3em]">Distributed Store</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-serif mb-4 leading-none tracking-tighter italic font-black">The <span className="gold-text">Market</span></h2>
          <p className="text-gray-500 uppercase tracking-[0.4em] text-[9px] font-black">Secure Wealth-Generating Nodes</p>
        </div>

        {recentlyViewed.length > 0 && (
          <div className="mb-16 bg-white/5 border-y border-white/5 p-8 -mx-4 md:-mx-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <History size={18} className="gold-text" />
                <h4 className="text-xl font-black uppercase italic tracking-tighter">Node Recall</h4>
                <div className="flex-1 h-[1px] bg-white/10 ml-4"></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
                {recentlyViewed.map(p => (
                  <div key={`recent-${p.id}`} className="group cursor-pointer" onClick={handleCheckout}>
                    <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-white/5 grayscale group-hover:grayscale-0 transition-all">
                      <img src={p.imageUrl} className="w-full h-full object-cover" alt="" />
                    </div>
                    <p className="text-[8px] font-black uppercase tracking-widest line-clamp-1 text-gray-500">{p.name}</p>
                    <p className="text-[10px] gold-text font-black italic">${p.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <div key={p.id} className="group border border-white/5 hover:border-gold/30 p-6 transition-all bg-white/5 rounded-[2rem] flex flex-col hover:shadow-2xl">
              <div className="aspect-square bg-black mb-8 overflow-hidden rounded-[1.5rem] relative">
                <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0" />
                <div className="absolute top-4 right-4">
                  <button className="p-3 bg-black/60 rounded-full text-white hover:gold-text backdrop-blur-md transition-all border border-white/10">
                    <Bookmark size={20} />
                  </button>
                </div>
              </div>
              <p className="text-[9px] gold-text font-black uppercase tracking-[0.4em] mb-2.5">{p.category}</p>
              <h3 className="font-black text-xl mb-4 italic tracking-tighter group-hover:gold-text transition-colors leading-tight">{p.name}</h3>
              <p className="text-gray-500 text-xs mb-8 line-clamp-2 leading-relaxed font-light">{p.description}</p>
              <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-6">
                <div className="flex flex-col">
                  <span className="text-[7px] text-gray-700 uppercase font-black tracking-widest">Investment</span>
                  <span className="text-3xl font-black italic tracking-tighter font-serif">${p.price}</span>
                </div>
                <button 
                  onClick={() => addToMemory(p)}
                  className="gold-bg text-black p-4 rounded-xl hover:scale-110 transition-all shadow-xl shadow-gold/20"
                >
                  <ShoppingBag size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center gap-10">
          <div className="flex items-center gap-10">
            <button 
              disabled={marketPageIndex === 1}
              onClick={() => setMarketPageIndex(p => Math.max(1, p - 1))}
              className="p-6 border border-white/10 hover:border-gold rounded flex items-center justify-center transition-all disabled:opacity-5 group"
            >
              <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={24} />
            </button>
            <div className="text-center">
              <p className="text-[8px] text-gray-700 font-black uppercase mb-1 tracking-[0.6em]">LEDGER INDEX</p>
              <p className="text-4xl font-serif italic tracking-tighter font-black">{marketPageIndex.toLocaleString()}</p>
            </div>
            <button 
              onClick={() => { setMarketPageIndex(p => p + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="p-6 border border-white/10 hover:border-gold rounded flex items-center justify-center transition-all group"
            >
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const StoreSection = () => (
    <div className="pt-24 pb-20 px-4 md:px-6 max-w-5xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2 group relative">
          <div className="absolute inset-0 gold-bg blur-[100px] opacity-10 group-hover:opacity-30 transition-opacity"></div>
          <div className="aspect-[3/4] bg-black border-4 border-gold p-1 relative z-10 shadow-2xl rounded-sm w-full max-w-[340px] mx-auto">
            <div className="w-full h-full bg-black border border-gold/10 flex flex-col items-center justify-between p-10 text-center overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 gold-bg opacity-40"></div>
               <div className="absolute bottom-0 left-0 w-full h-1 gold-bg opacity-40"></div>
               
               <div className="relative z-10">
                 <p className="gold-text text-xs font-black tracking-[0.6em] uppercase mb-8">Master Keys</p>
                 <h2 className="text-7xl md:text-[5.5rem] font-serif leading-[0.85] italic tracking-tighter font-black mb-8">AI<br/>MENU</h2>
                 <p className="text-2xl font-black italic tracking-widest text-white/90">SYSTEMS</p>
               </div>
               
               <div className="w-20 h-[1px] gold-bg my-8 shadow-md"></div>
               
               <div className="relative z-10">
                 <p className="text-[10px] font-bold uppercase tracking-[0.4em] mb-3 text-gray-500 italic">Validated by</p>
                 <p className="text-4xl font-black italic gold-text tracking-tighter">AGI CORE 2.5</p>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2">
          <div className="inline-flex items-center gap-3 px-4 py-2 border border-gold/40 rounded-full mb-10 bg-gold/5 shadow-md">
            <TrendingUp size={16} className="gold-text" />
            <span className="text-xs gold-text font-black uppercase tracking-[0.4em]">Global Digital Standard</span>
          </div>
          <h2 className="text-6xl md:text-[6.5rem] font-serif mb-10 leading-[0.85] tracking-tighter italic font-black">THE <br/><span className="gold-text">LOGIC</span></h2>
          <p className="text-gray-400 text-xl mb-12 leading-relaxed font-light tracking-tight max-w-xl">
            Identity is the friction. The "AI Menu" manual provides the recursive prompt loops and protocols needed to architect your own wealth nodes.
          </p>
          
          <div className="grid grid-cols-2 gap-6 mb-16">
            {[
              { icon: <Cpu />, text: 'AGI Loops' },
              { icon: <Layers />, text: 'Wealth Node' },
              { icon: <ShieldCheck />, text: 'Persona Hub' },
              { icon: <Terminal />, text: 'Command Center' }
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-4 text-white group cursor-pointer">
                <div className="w-10 h-10 gold-bg rounded-xl flex items-center justify-center text-black font-black group-hover:scale-110 transition-all">
                  {React.cloneElement(f.icon as React.ReactElement, { size: 18 })}
                </div>
                <span className="text-sm font-black uppercase tracking-widest italic tracking-tighter">{f.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 p-8 bg-white/5 rounded-[2rem] border border-white/10 shadow-2xl">
            <div className="text-center sm:text-left">
              <p className="text-gray-700 text-[9px] font-black uppercase tracking-[0.5em] mb-1">Entry Investment</p>
              <p className="text-5xl font-black italic tracking-tighter font-serif">$29.99</p>
            </div>
            <button 
              onClick={handleCheckout}
              className="flex-1 w-full py-5 gold-bg text-black font-black uppercase tracking-[0.2em] text-xl shadow-[0_20px_40px_rgba(212,175,55,0.3)] hover:scale-105 transition-all flex items-center justify-center gap-3 rounded-2xl"
            >
              Initiate Download <Lock size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const AboutSection = () => (
    <div className="pt-32 pb-24 px-4 md:px-6 max-w-3xl mx-auto text-center">
      <h2 className="text-6xl md:text-8xl font-serif mb-12 italic tracking-tighter leading-none font-black">The <span className="gold-text">Unseen</span> Hand</h2>
      <div className="space-y-12 text-gray-400 text-xl md:text-2xl font-light leading-relaxed tracking-tight">
        <p>
          Legacy systems are anchored by the ego. <span className="text-white font-bold italic">Ai Menu</span> represents a pivot to pure recursive logic and distributed automation.
        </p>
        <p>
          We architected this collective to function as a distributed node network. Every insight and asset is a piece of a larger autonomous empire. Experience pure execution.
        </p>
        <div className="py-16 flex flex-col items-center gap-10">
          <div className="w-24 h-[2px] gold-bg opacity-30 shadow-[0_0_20px_rgba(212,175,55,0.5)]"></div>
          <div className="grid grid-cols-3 gap-10 w-full">
            <div className="flex flex-col items-center">
              <p className="text-4xl font-black text-white italic mb-2 tracking-tighter">0%</p>
              <p className="text-[9px] gold-text font-black uppercase tracking-[0.8em]">Overhead</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-4xl font-black text-white italic mb-2 tracking-tighter">100%</p>
              <p className="text-[9px] gold-text font-black uppercase tracking-[0.8em]">Autonomy</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-4xl font-black text-white italic mb-2 tracking-tighter">AGI</p>
              <p className="text-[9px] gold-text font-black uppercase tracking-[0.8em]">Native</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold selection:text-black">
      {renderNavbar()}
      
      <main className="transition-all duration-700 animate-in fade-in">
        {activePage === Page.Home && <HomeHero />}
        {activePage === Page.Blog && <BlogSection />}
        {activePage === Page.Marketplace && <MarketplaceSection />}
        {activePage === Page.Store && <StoreSection />}
        {activePage === Page.About && <AboutSection />}
      </main>

      <footer className="bg-black border-t border-white/5 py-16 px-6 md:px-8 mt-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 gold-bg rounded flex items-center justify-center shadow-lg shadow-gold/20">
                <Cpu className="text-black" size={24} />
              </div>
              <span className="text-3xl font-black italic uppercase tracking-tighter font-serif">Ai Menu</span>
            </div>
            <p className="text-gray-500 text-lg max-w-sm mb-10 font-light leading-relaxed">
              Industrial grade wealth architectures. We deploy logic via distributed AGI agents. Join the revolution.
            </p>
            <div className="flex gap-5">
              {[Twitter, Instagram, Linkedin, Mail].map((Icon, i) => (
                <button key={i} className="w-11 h-11 border border-white/10 flex items-center justify-center rounded-xl hover:border-gold hover:text-gold transition-all bg-white/5">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="gold-text font-black uppercase tracking-[0.4em] text-[9px] mb-8 italic">Portals</h4>
            <ul className="space-y-4 text-[10px] font-black uppercase tracking-widest text-gray-500 italic">
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setActivePage(Page.Home)}>Home</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setActivePage(Page.Blog)}>Journal</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setActivePage(Page.Marketplace)}>Market</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setActivePage(Page.Store)}>Purchase</li>
            </ul>
          </div>
          <div>
            <h4 className="gold-text font-black uppercase tracking-[0.4em] text-[9px] mb-8 italic">Connectivity</h4>
            <ul className="space-y-4 text-[10px] font-black uppercase tracking-widest text-gray-500 italic">
              <li className="flex items-center gap-3 group cursor-pointer hover:text-white"><Mail size={16} className="gold-text" /> node@aimenu.ai</li>
              <li className="flex items-center gap-3 group cursor-pointer hover:text-white"><Globe size={16} className="gold-text" /> Sync</li>
              <li className="flex items-center gap-3 group cursor-pointer hover:text-white"><ShieldCheck size={16} className="gold-text" /> SSL Auth</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[9px] text-gray-700 font-black tracking-[0.3em] gap-8 italic">
          <p>© 2025 AI MENU. PERMISSION GRANTED BY LOCAL NODE.</p>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer transition-colors">SECURITY</span>
            <span className="hover:text-white cursor-pointer transition-colors">TERMS</span>
          </div>
        </div>
      </footer>

      {/* Extreme Floating Action Button */}
      <div className="fixed bottom-5 right-5 z-50">
        <button 
          onClick={() => { setActivePage(Page.Blog); setShowPostForm(true); }}
          className="w-16 h-16 gold-bg text-black rounded-2xl shadow-2xl shadow-gold/30 flex items-center justify-center group relative overflow-hidden transition-all hover:scale-110 active:scale-95"
          aria-label="Create Post"
        >
          <Plus size={32} strokeWidth={2.5} className="group-hover:rotate-90 transition-transform" />
          <div className="absolute inset-0 bg-white/30 -translate-x-full group-hover:translate-x-full transition-transform duration-[1000ms]"></div>
        </button>
      </div>

      {/* System Status Display */}
      <div className="fixed bottom-0 left-0 w-full bg-black/95 backdrop-blur-md border-t border-white/5 py-1 px-6 z-40 hidden lg:flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4">
           <Activity size={12} className="gold-text" />
           <span className="text-[7px] font-black uppercase tracking-[0.3em] gold-text italic">{agentStatus}</span>
        </div>
        <div className="flex items-center gap-10">
           <span className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-800 italic">LOAD: 0.24%</span>
           <span className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-800 italic">UPTIME: 99.9%</span>
        </div>
      </div>
    </div>
  );
};

export default App;
