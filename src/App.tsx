import React, { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home,
  Youtube, 
  Instagram, 
  Facebook, 
  Play, 
  Pause,
  ExternalLink, 
  Info, 
  Zap, 
  Disc, 
  Globe, 
  Newspaper, 
  MapPin,
  LayoutGrid,
  Video,
  Share2,
  Calendar,
  ChevronRight,
  ChevronLeft,
  X,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Palette,
  Skull,
  Flame,
  Lock,
  ShieldAlert,
  User,
  Plus,
  Trash2,
  LogOut,
  Save,
  Loader2,
  Edit2,
  Users,
  Upload,
  Image as ImageIcon,
  PlusCircle,
  Shirt,
  Search,
  MoreHorizontal,
  Brush,
  Shield
} from 'lucide-react';
import { ProductRegistration } from './components/ProductRegistration';
import { MemberRegistration } from './components/MemberRegistration';
import { StorePage } from './components/StorePage';
import { CheckoutModal } from './components/CheckoutModal';
import { supabase } from './lib/supabase';
import { Show, Product } from './types';

// --- Types ---
interface Tab {
  id: string;
  label: string;
  icon: ReactNode;
}

// --- Constants ---
const TABS: Tab[] = [
  { id: 'media', label: 'MÍDIA', icon: <Play className="w-5 h-5" /> },
  { id: 'shop', label: 'LOJA', icon: <Shirt className="w-5 h-5" /> },
  { id: 'home', label: 'INÍCIO', icon: <Home className="w-5 h-5" /> },
  { id: 'events', label: 'EVENTOS', icon: <Calendar className="w-5 h-5" /> },
  { id: 'band', label: 'BAND', icon: <User className="w-5 h-5" /> },
];

const ADMIN_TABS: Tab[] = [
  { id: 'agenda', label: 'AGENDA', icon: <Calendar className="w-5 h-5" /> },
  { id: 'banda', label: 'BANDA', icon: <Users className="w-5 h-5" /> },
  { id: 'merchan', label: 'MERCHAN', icon: <Shirt className="w-5 h-5" /> },
];

const SHOWS = [
  { date: '15 MAI', venue: 'Correria Music Bar', city: 'Vila Velha, ES', status: 'CONFIRMADO' },
  { date: '22 MAI', venue: 'Matrix Music Hall', city: 'Cariacica, ES', status: 'CONFIRMADO' },
  { date: '05 JUN', venue: 'Hangar 110', city: 'São Paulo, SP', status: 'EM BREVE' },
];

const YOUTUBE_VIDEOS = [
  { id: 'R19lilz5lgs', title: 'CÃES DE RUA', duration: '03:45', isNew: true },
  { id: 'XNPWO170y-Q', title: 'RESPEITO', duration: '02:15', isNew: false },
  { id: '9fCd7nYOAP8', title: 'UM POR TODOS', duration: '04:10', isNew: false },
];

const SONGS = [
  { 
    title: 'Cães de Rua', 
    image: '/caes_de_rua.jpg',
    audio: '/caes_de_rua.mp3'
  },
  { 
    title: 'Doente', 
    image: '/doente.jpg',
    audio: '/doente.mp3'
  },
  { 
    title: 'Grilhões', 
    image: '/grilhoes.jpg',
    audio: '/grilhoes.mp3'
  },
  { 
    title: 'Respeito', 
    image: '/respeito.png',
    audio: '/respeito.mp3'
  },
  { 
    title: 'Um por Todos', 
    image: '/um_por_todos.jpg',
    audio: '/um_por_todos.mp3'
  },
];

const EXTERNAL_LINKS = [
  { name: 'Whiplash', url: 'https://whiplash.net/bandas/d/doggbite.html', icon: <Newspaper className="w-4 h-4" /> },
  { name: 'Headbangers News', url: 'https://www.headbangersnews.com.br/noticias/doggbite-o-harcore-capixaba-e-a-mordida-raivosa-no-single-caes-de-rua/', icon: <Newspaper className="w-4 h-4" /> },
  { name: 'Roadie Crew', url: 'https://roadiecrew.com/events/project46-limbo7-187-hc-doggbite-metalworks-vila-velha-es/', icon: <MapPin className="w-4 h-4" /> },
  { name: 'Behance (BH Moshpit)', url: 'https://www.behance.net/gallery/195348163/Doggbite-no-BH-MOSHPIT', icon: <LayoutGrid className="w-4 h-4" /> },
  { name: 'Mapa da Cultura ES', url: 'https://mapa.cultura.es.gov.br/agente/1389146/', icon: <MapPin className="w-4 h-4" /> },
];

// --- Components ---

const GlassCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`glass-2 metal-border rounded-3xl p-6 transition-all duration-500 hover:shadow-[0_0_40px_rgba(57,255,20,0.2)] relative overflow-hidden group ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10">
      {children}
    </div>
  </div>
);

const MemberSkeleton = () => (
  <div className="glass-2 metal-border rounded-3xl overflow-hidden p-0">
    <div className="aspect-square skeleton" />
    <div className="p-4 space-y-3">
      <div className="h-6 w-3/4 skeleton rounded-lg" />
      <div className="h-3 w-1/2 skeleton rounded-lg" />
      <div className="space-y-2 pt-2">
        <div className="h-3 w-full skeleton rounded-lg" />
        <div className="h-3 w-5/6 skeleton rounded-lg" />
      </div>
    </div>
  </div>
);

const MemberCarousel = ({ images, name, role }: { images: string[], name: string, role: string }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="aspect-square relative overflow-hidden bg-zinc-900">
      <AnimatePresence>
        <motion.img
          key={images[index]}
          src={images[index] || 'https://picsum.photos/seed/band/800/800'}
          alt={name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "linear" }}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 will-change-transform"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if (!target.src.includes('picsum.photos')) {
              target.src = 'https://picsum.photos/seed/error/800/800';
            }
          }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 z-10" />
      
      {/* Indicators */}
      {images.length > 1 && (
        <div className="absolute top-4 right-4 flex gap-1">
          {images.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 rounded-full transition-all duration-500 ${i === index ? 'w-4 bg-brand-neon' : 'w-1 bg-white/30'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Visualizer = ({ isPlaying }: { isPlaying: boolean }) => (
  <div className="flex items-end gap-[2px] h-6 md:h-8">
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={i}
        animate={isPlaying ? {
          height: [
            Math.random() * 100 + "%",
            Math.random() * 100 + "%",
            Math.random() * 100 + "%"
          ]
        } : { height: "20%" }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.05
        }}
        className="w-1 bg-brand-neon rounded-full"
        style={{ opacity: 0.4 + (i / 12) * 0.6 }}
      />
    ))}
  </div>
);

const YouTubeWidget = ({ videoId }: { videoId: string }) => (
  <div className="w-full aspect-video rounded-2xl overflow-hidden glass border-none">
    <iframe
      width="100%"
      height="100%"
      src={`https://www.youtube.com/embed/${videoId}`}
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  </div>
);

interface SongCardProps {
  song: any;
  index: number;
  activeTab: string;
  key?: any;
}

const MusicPlayerCard = ({ 
  songs, 
  currentIndex, 
  setCurrentIndex, 
  isPlaying, 
  setIsPlaying,
  progress,
  setProgress,
  duration,
  currentTime,
  onSeek
}: { 
  songs: any[], 
  currentIndex: number, 
  setCurrentIndex: (i: number) => void, 
  isPlaying: boolean, 
  setIsPlaying: (p: boolean) => void,
  progress: number,
  setProgress: (p: number) => void,
  duration: number,
  currentTime: number,
  onSeek: (time: number) => void
}) => {
  const [showPlaylist, setShowPlaylist] = useState(false);
  const currentSong = songs[currentIndex];

  const nextSong = () => setCurrentIndex((currentIndex + 1) % songs.length);
  const prevSong = () => setCurrentIndex((currentIndex - 1 + songs.length) % songs.length);

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl mx-auto px-2 md:px-0"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_e, info) => {
        if (info.offset.x > 100) prevSong();
        else if (info.offset.x < -100) nextSong();
      }}
    >
      <div className="relative group">
        {/* Dynamic Background Glow */}
        <div className="absolute -inset-6 bg-brand-neon/5 blur-[60px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity duration-1000" />
        
        <GlassCard className="p-0 overflow-hidden border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] relative z-10">
          <div className="flex flex-col lg:flex-row">
            {/* Main Player Area */}
            <div className="flex-1 p-3 md:p-10 space-y-3 md:space-y-10 border-r border-white/5">
              <div className="flex flex-col md:flex-row gap-3 md:gap-10 items-center">
                {/* Album Art Section */}
                <div className="relative group/art">
                  <div className="relative w-28 h-28 md:w-64 md:h-64 rounded-xl md:rounded-3xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.6)] border border-white/10 flex-shrink-0">
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={currentSong.title}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        src={currentSong.image} 
                        alt={currentSong.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    {/* Visualizer Overlay */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center px-4">
                      <Visualizer isPlaying={isPlaying} />
                    </div>
                  </div>
                  
                  {/* Vinyl Record Effect */}
                  <motion.div 
                    animate={isPlaying ? { rotate: 360 } : {}}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute -right-10 top-1/2 -translate-y-1/2 w-32 h-32 bg-zinc-900 rounded-full border-[8px] border-zinc-800 shadow-xl -z-10 opacity-0 lg:opacity-60 group-hover/art:right-[-60px] transition-all duration-700"
                  >
                    <div className="absolute inset-0 rounded-full border border-white/10" />
                    <div className="absolute inset-[40%] rounded-full bg-brand-neon/10 border border-brand-neon/30" />
                  </motion.div>
                </div>

                {/* Info & Controls */}
                <div className="flex-1 text-center md:text-left space-y-2 md:space-y-8 w-full">
                  <div className="space-y-1">
                    <div className="flex items-center justify-center md:justify-start gap-2 mb-0.5">
                      <span className="px-1 py-0.5 rounded bg-brand-neon/10 text-brand-neon text-[7px] md:text-[10px] font-black tracking-widest uppercase border border-brand-neon/20">Now Playing</span>
                      <motion.div 
                        animate={isPlaying ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-1.5 h-1.5 rounded-full bg-brand-neon shadow-[0_0_8px_var(--color-brand-neon)]" 
                      />
                    </div>
                    <motion.h4 
                      key={currentSong.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xl md:text-5xl font-bold text-white tracking-[2px] md:tracking-[4px] uppercase leading-none"
                      style={{ fontFamily: "'Courier New', Courier, monospace" }}
                    >
                      {currentSong.title}
                    </motion.h4>
                    <p className="text-[10px] md:text-sm font-black text-white/30 tracking-[0.3em] md:tracking-[0.4em] uppercase">Doggbite • Hardcore</p>
                  </div>

                  <div className="flex items-center justify-center md:justify-start gap-4 md:gap-12">
                    <button 
                      onClick={(e) => { e.stopPropagation(); prevSong(); }}
                      className="text-white/20 hover:text-brand-neon transition-all hover:scale-110 active:scale-90"
                    >
                      <SkipBack className="w-5 h-5 md:w-10 md:h-10" />
                    </button>
                    
                    <button 
                      onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
                      className="w-12 h-12 md:w-24 md:h-24 rounded-full bg-brand-neon flex items-center justify-center text-black shadow-[0_0_30px_rgba(162,255,0,0.5)] hover:scale-105 active:scale-95 transition-all relative group/play"
                    >
                      <div className="absolute inset-0 rounded-full bg-brand-neon animate-pulse opacity-10" />
                      {isPlaying ? <Pause className="w-5 h-5 md:w-10 md:h-10 relative z-10" /> : <Play className="w-5 h-5 md:w-10 md:h-10 fill-current ml-1 relative z-10" />}
                    </button>

                    <button 
                      onClick={(e) => { e.stopPropagation(); nextSong(); }}
                      className="text-white/20 hover:text-brand-neon transition-all hover:scale-110 active:scale-90"
                    >
                      <SkipForward className="w-5 h-5 md:w-10 md:h-10" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Lava-Gold SeekBar */}
              <div className="space-y-2">
                <div className="flex justify-between text-[8px] md:text-[10px] font-black text-white/20 tracking-widest uppercase">
                  <span>{formatTime(currentTime)}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setShowPlaylist(!showPlaylist); }}
                    className="lg:hidden text-brand-neon/60 hover:text-brand-neon transition-colors"
                  >
                    {showPlaylist ? 'Ocultar Playlist' : 'Ver Playlist'}
                  </button>
                  <span>{formatTime(duration)}</span>
                </div>
                <div className="relative h-2 md:h-3 w-full bg-white/5 rounded-full overflow-hidden group/seek shadow-inner">
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={progress}
                    onChange={(e) => onSeek(parseInt(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                  />
                  <motion.div 
                    animate={isPlaying ? {
                      opacity: [0.9, 1, 0.9],
                      boxShadow: [
                        "0 0 10px rgba(255,165,0,0.6)",
                        "0 0 20px rgba(255,215,0,0.8)",
                        "0 0 10px rgba(255,165,0,0.6)"
                      ]
                    } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="h-full bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FF4500] relative z-10 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Sidebar Playlist */}
            <AnimatePresence>
              {(showPlaylist || window.innerWidth >= 1024) && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className={`w-full lg:w-80 bg-black/20 backdrop-blur-md overflow-hidden lg:block`}
                >
                  <div className="p-6 md:p-8 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <h5 className="text-[10px] md:text-[12px] font-black text-brand-neon tracking-[0.3em] uppercase flex items-center gap-2">
                        <LayoutGrid className="w-3 h-3 md:w-4 md:h-4" /> Playlist
                      </h5>
                      <div className="flex gap-3">
                        <Shuffle className="w-3 h-3 md:w-4 md:h-4 text-white/20 hover:text-brand-neon cursor-pointer transition-colors" />
                        <Repeat className="w-3 h-3 md:w-4 md:h-4 text-white/20 hover:text-brand-neon cursor-pointer transition-colors" />
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-2 max-h-[180px] lg:max-h-none overflow-y-auto pr-2 custom-scrollbar">
                      {songs.map((song, i) => (
                        <button
                          key={i}
                          onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); setIsPlaying(true); }}
                          className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all group/item ${
                            currentIndex === i 
                              ? 'bg-brand-neon/10 border border-brand-neon/30' 
                              : 'hover:bg-white/5 border border-transparent'
                          }`}
                        >
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-white/5">
                            <img src={song.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 text-left">
                            <p className={`text-[9px] md:text-[11px] font-black uppercase tracking-widest ${
                              currentIndex === i ? 'text-brand-neon' : 'text-white/80'
                            }`}>
                              {song.title}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
};

const MiniPlayer = ({ 
  currentSong, 
  isPlaying, 
  setIsPlaying,
  progress,
  onSeek,
  onNext,
  onPrev,
  onClose
}: { 
  currentSong: any, 
  isPlaying: boolean, 
  setIsPlaying: (p: boolean) => void,
  progress: number,
  onSeek: (val: number) => void,
  onNext: () => void,
  onPrev: () => void,
  onClose: () => void
}) => (
  <motion.div
    initial={{ y: 100, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: 100, opacity: 0 }}
    className="fixed bottom-20 left-4 right-4 z-40 lg:hidden"
  >
    <div className="bg-black/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-3 flex flex-col gap-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-white/10 shadow-lg">
          <img src={currentSong.image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <h6 className="text-[9px] font-black text-white uppercase tracking-widest truncate">{currentSong.title}</h6>
          <p className="text-[7px] font-black text-brand-neon/60 uppercase tracking-tighter">Doggbite</p>
        </div>
        
        <div className="flex items-center gap-1">
          <button 
            onClick={onPrev}
            className="p-2 text-white/40 hover:text-white transition-colors"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-9 h-9 rounded-full bg-brand-neon flex items-center justify-center text-black shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          <button 
            onClick={onNext}
            className="p-2 text-white/40 hover:text-white transition-colors"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <div className="w-[1px] h-4 bg-white/10 mx-1" />

          <button 
            onClick={onClose}
            className="p-2 text-white/20 hover:text-red-500 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Mini Progress Bar */}
      <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={progress}
          onChange={(e) => onSeek(parseInt(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
        />
        <div 
          className="h-full bg-brand-neon shadow-[0_0_10px_var(--color-brand-neon)] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  </motion.div>
);

const SplashScreen = ({ onComplete }: { onComplete: () => void; key?: string }) => {
  const [ripples, setRipples] = useState<{id: number, x: number, y: number}[]>([]);

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    const newRipple = { id: Date.now(), x: clientX, y: clientY };
    setRipples(prev => [...prev, newRipple]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id));
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#050505] cursor-pointer"
      onClick={handleInteraction}
      onTouchStart={handleInteraction}
    >
      {/* Background Image - Industrial Alley / Doggbite Doente */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity"
        style={{ backgroundImage: 'url("/splash_screen.png")' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#022c16]/60 via-black/40 to-black/80" />

      {/* Content Center (No Card) */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.img 
          src="/logo2.png"
          alt="Doggbite Logo"
          className="w-56 h-56 mb-12 object-contain drop-shadow-[0_0_30px_rgba(223,255,0,0.4)]"
          animate={{ 
            y: [0, -15, 0],
            filter: ["drop-shadow(0 0 15px rgba(223,255,0,0.3))", "drop-shadow(0 0 40px rgba(223,255,0,0.6))", "drop-shadow(0 0 15px rgba(223,255,0,0.3))"] 
          }}
          transition={{ 
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            filter: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
          }}
        />
        
        {/* Custom Loading Icon */}
        <div className="relative w-14 h-14">
          <motion.div 
            className="absolute inset-0 border-2 border-[#DFFF00]/20 rounded-full"
          />
          <motion.div 
            className="absolute inset-0 border-t-2 border-[#DFFF00] rounded-full shadow-[0_0_15px_#DFFF00]"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>

      {/* Ripples & Particles */}
      {ripples.map(ripple => (
        <div key={ripple.id} className="absolute pointer-events-none z-50" style={{ left: ripple.x, top: ripple.y }}>
          <motion.div
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border-2 border-[#DFFF00]"
          />
          {/* Particles */}
          {[...Array(6)].map((_, i) => {
            const angle = (i * 60) * (Math.PI / 180);
            return (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{ 
                  x: Math.cos(angle) * 80, 
                  y: Math.sin(angle) * 80, 
                  opacity: 0,
                  scale: 0
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute w-1.5 h-1.5 bg-[#DFFF00] rounded-full shadow-[0_0_8px_#DFFF00]"
              />
            )
          })}
        </div>
      ))}

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/5">
        <motion.div 
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 3, ease: "linear" }}
          className="h-full bg-[#DFFF00] shadow-[0_0_20px_#DFFF00]"
        />
      </div>
    </motion.div>
  );
};

const THEMES = {
  green: {
    neon: '#A2FF00',
    bgStart: '#0c1c11',
    bgEnd: '#000000'
  },
  orange: {
    neon: '#FF5722',
    bgStart: '#1f2937',
    bgEnd: '#431407'
  }
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(YOUTUBE_VIDEOS[0]);

  const handleScroll = (e: React.UIEvent<HTMLElement>) => {
    const currentScrollY = e.currentTarget.scrollTop;
    if (currentScrollY > lastScrollY && currentScrollY > 50) {
      setShowHeader(false);
    } else {
      setShowHeader(true);
    }
    setLastScrollY(currentScrollY);
  };
  const [theme, setTheme] = useState<'green' | 'orange'>('green');
  const [shows, setShows] = useState<Show[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingShows, setIsLoadingShows] = useState(true);
  const [isLoadingMembers, setIsLoadingMembers] = useState(true);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminTab, setAdminTab] = useState<'agenda' | 'banda' | 'merchan'>('agenda');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({ email: '', password: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<any>(null);
  const [memberDeleteConfirm, setMemberDeleteConfirm] = useState<any>(null);
  const [productDeleteConfirm, setProductDeleteConfirm] = useState<any>(null);
  const [editingShowId, setEditingShowId] = useState<any>(null);
  const [isShowFormOpen, setIsShowFormOpen] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<any>(null);
  const [isMemberFormOpen, setIsMemberFormOpen] = useState(false);
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [newShow, setNewShow] = useState<Show>({ date: '', time: '', venue: '', city: '', state: '', status: 'CONFIRMADO' });
  const [newMember, setNewMember] = useState({ name: '', role: '', image_url: '', description: '', gallery: [] as string[] });
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [uploading, setUploading] = useState(false);

  // Player State
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlayerActive, setIsPlayerActive] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) setIsPlayerActive(true);
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Playback error:", error);
          // Auto-play might be prevented by browser
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSongIndex]);

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const dur = audioRef.current.duration;
      setCurrentTime(current);
      setDuration(dur);
      setProgress((current / dur) * 100);
    }
  };

  const onEnded = () => {
    setCurrentSongIndex((prev) => (prev + 1) % SONGS.length);
  };

  const onSeek = (val: number) => {
    if (audioRef.current) {
      const time = (val / 100) * audioRef.current.duration;
      audioRef.current.currentTime = time;
      setProgress(val);
    }
  };

  const currentTheme = THEMES[theme];

  useEffect(() => {
    fetchShows();
    fetchMembers();
    fetchProducts();
    
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
      setUser(session?.user || null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchShows = async () => {
    setIsLoadingShows(true);
    try {
      const { data, error } = await supabase
        .from('shows')
        .select('*')
        .order('id', { ascending: false });
      
      if (error) throw error;
      setShows(data || []);
    } catch (error) {
      console.error('Error fetching shows:', error);
    } finally {
      setIsLoadingShows(false);
    }
  };

  const fetchMembers = async () => {
    setIsLoadingMembers(true);
    try {
      console.log('Buscando integrantes no banco...');
      const { data, error } = await supabase
        .from('members')
        .select('*');
      
      if (error) {
        console.error('Erro Supabase fetchMembers:', error);
        throw error;
      }
      
      // Filtro rigoroso para remover "fantasmas" (sem nome ou nulos)
      const validData = (data || []).filter(item => 
        item.name && 
        item.name.trim() !== "" &&
        item.name !== 'undefined' &&
        item.name !== 'null'
      );

      // Removemos a de-duplicação por nome que escondia duplicatas reais do banco
      console.log('Integrantes carregados:', data?.length, 'Válidos:', validData.length);
      setMembers(validData);
    } catch (error: any) {
      console.error('Erro ao buscar integrantes:', error.message);
      setStatusMessage({ text: 'Erro ao carregar integrantes: ' + error.message, type: 'error' });
    } finally {
      setIsLoadingMembers(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    setIsDeleting(id);
    try {
      console.log('Tentando excluir integrante:', id);
      const { error } = await supabase
        .from('members')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Erro DELETE Supabase:', error);
        throw new Error(`O banco de dados recusou a exclusão: ${error.message}. Verifique as políticas de RLS.`);
      }

      // Atualiza a lista localmente apenas se a deleção no banco foi confirmada
      setMembers(prev => prev.filter(member => member.id !== id));
      setStatusMessage({ text: 'Integrante removido com sucesso!', type: 'success' });
    } catch (error: any) {
      console.error('Erro ao excluir:', error.message);
      setStatusMessage({ text: 'Erro ao excluir integrante: ' + error.message, type: 'error' });
    } finally {
      setIsDeleting(null);
      setMemberDeleteConfirm(null);
      setTimeout(() => setStatusMessage(null), 3000);
    }
  };

  const fetchProducts = async () => {
    setIsLoadingProducts(true);
    try {
      console.log('Buscando produtos no banco...');
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: false });
      
      if (error) throw error;
      
      // Filtro de segurança rigoroso: remove itens "fantasmas" 
      const validData = (data || []).filter(item => 
        item.name && 
        item.name.trim() !== "" && 
        item.name !== 'undefined' &&
        item.name !== 'null' &&
        Number(item.price) > 0
      );

      // Removemos a de-duplicação por nome para permitir que o admin veja e exclua duplicatas reais
      console.log('Produtos carregados:', data?.length, 'Válidos:', validData.length);
      setProducts(validData);
    } catch (error: any) {
      console.error('Erro ao buscar produtos:', error.message);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    setIsDeleting(id);
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      
      if (error) {
        console.error('Erro DELETE Supabase:', error);
        throw new Error(`O banco de dados recusou a exclusão: ${error.message}. Verifique as políticas de RLS.`);
      }
      
      setProducts(prev => prev.filter(p => p.id !== id));
      setStatusMessage({ text: 'Produto removido!', type: 'success' });
    } catch (err: any) {
      console.error('Erro ao remover produto:', err.message);
      setStatusMessage({ text: 'Erro ao remover: ' + err.message, type: 'error' });
    } finally {
      setProductDeleteConfirm(null);
      setIsDeleting(null);
      setTimeout(() => setStatusMessage(null), 3000);
    }
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    const newFiles = Array.from(files);
    setSelectedFiles(prev => [...prev, ...newFiles]);
  };

  const removeSelectedFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const BUCKET_NAME = 'galeria-de-produtos';

  const uploadImagesToSupabase = async (files: File[]) => {
    const uploadedUrls: string[] = [];
    
    for (const file of files) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `public/${fileName}`;

      try {
        console.log(`A iniciar upload para o bucket: ${BUCKET_NAME}...`);
        
        const { error: uploadError } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(filePath, file);

        if (uploadError) throw new Error(uploadError.message);

        console.log("Upload concluído com sucesso!");

        const { data: { publicUrl } } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(filePath);
          
        console.log('URL gerada para imagem:', publicUrl);
        uploadedUrls.push(publicUrl);
      } catch (error: any) {
        if (error.message && error.message.toLowerCase().includes('not found')) {
          console.error(`ERRO CRÍTICO: O bucket "${BUCKET_NAME}" não foi encontrado. Verifique se o nome está correto no painel de controlo.`);
          throw new Error(`O bucket "${BUCKET_NAME}" não foi encontrado no Supabase.`);
        } else {
          console.error("Erro no upload:", error?.message || error);
          throw new Error(`Erro no upload da imagem ${file.name}: ${error?.message || error}`);
        }
      }
    }
    
    return uploadedUrls;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <div 
        className="h-screen font-sans text-white relative selection:bg-[var(--color-brand-neon)] selection:text-black overflow-hidden flex flex-col transition-colors duration-700"
        style={{ 
          '--color-brand-neon': currentTheme.neon,
          background: `linear-gradient(to bottom, ${currentTheme.bgStart}, ${currentTheme.bgEnd})`
        } as React.CSSProperties}
      >
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 noise pointer-events-none opacity-40" />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] blur-[120px] rounded-full transition-colors duration-700" 
          style={{ backgroundColor: 'color-mix(in srgb, var(--color-brand-neon) 10%, transparent)' }}
        />
      </div>

      {/* Fixed Top Bar */}
      <motion.header 
        initial={{ y: 0 }}
        animate={{ y: showHeader ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 w-full z-50 bg-transparent px-6 h-20 flex items-center justify-between" 
      >
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-2 h-2 rounded-full bg-brand-neon animate-pulse-neon" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative">
            {/* Pulsing Glow behind Logo */}
            <div 
              className={`absolute inset-0 blur-2xl opacity-40 rounded-full transition-colors duration-700 ${theme === 'green' ? 'bg-brand-neon' : 'bg-[#FF5722]'}`}
              style={{ transform: 'scale(1.5)' }}
            />
            <img 
              src={theme === 'green' ? '/logo2.png' : '/logo1.png'} 
              alt="Doggbite" 
              className={`h-14 w-auto object-contain pointer-events-auto relative z-10 ${theme === 'green' ? 'glow-green' : 'glow-orange'}`}
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        
        <div className="relative z-10">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-full hover:bg-white/10 transition-all duration-300"
            style={{ color: currentTheme.neon }}
            aria-label="Menu"
          >
            <MoreHorizontal className="w-8 h-8" />
          </button>

          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full right-0 mt-4 w-16 glass-dropdown rounded-full overflow-hidden z-50 p-2 flex flex-col items-center gap-4"
              >
                {/* Theme Switcher Icon */}
                <button 
                  onClick={() => {
                    setTheme(theme === 'green' ? 'orange' : 'green');
                    setShowMenu(false);
                  }}
                  className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/10 transition-all group"
                >
                  {theme === 'green' ? (
                    <Flame className="w-6 h-6 text-[#FF5722] glow-orange" />
                  ) : (
                    <Skull className="w-6 h-6 text-brand-neon glow-green" />
                  )}
                </button>

                {/* Admin Mode Icon */}
                <button 
                  onClick={() => {
                    setIsAdminMode(!isAdminMode);
                    setShowMenu(false);
                  }}
                  className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/10 transition-all"
                >
                  <Shield className="w-6 h-6 text-brand-neon" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Content Area in Overlay (z-index 2) */}
      <main 
        onScroll={handleScroll}
        className="flex-1 w-full overflow-y-auto px-4 md:px-6 pt-24 md:pt-32 pb-32 md:pb-40 relative z-10 scrollbar-hide flex flex-col items-center justify-start"
      >
        <div className={`w-full ${activeTab === 'media' ? 'max-w-4xl' : 'max-w-xl'} flex flex-col gap-8 relative z-20 my-auto transition-all duration-500`}>
          <AnimatePresence mode="wait">
            {isAdminMode ? (
              isLoggedIn ? (
                <motion.div
                  key="admin-dashboard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-black/60 backdrop-blur-2xl rounded-[40px] p-6 sm:p-10 border border-brand-neon/30 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col gap-8 w-full"
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand-neon/10 border border-brand-neon/20 flex items-center justify-center">
                        <ShieldAlert className="w-6 h-6 text-brand-neon" />
                      </div>
                      <div>
                        <h2 className="text-xl font-black tracking-tighter text-white uppercase italic">Painel Admin</h2>
                      </div>
                    </div>
                    <button 
                      onClick={async () => {
                        await supabase.auth.signOut();
                        setIsLoggedIn(false);
                      }}
                      className="p-3 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 transition-all text-white/60 hover:text-red-500"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Tabs Content */}
                  {adminTab === 'agenda' && (
                    <div className="space-y-8">
                       {/* Top Action Bar */}
                      <div className="flex items-center justify-between">
                        <h3 className="text-[10px] font-black tracking-[0.4em] text-brand-neon uppercase flex items-center gap-2">
                          <Calendar className="w-4 h-4" /> Agenda de Shows
                        </h3>
                        {!isShowFormOpen && !editingShowId && (
                          <button
                            onClick={() => setIsShowFormOpen(true)}
                            className="bg-brand-neon text-black px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase hover:scale-105 transition-transform flex items-center gap-2"
                          >
                            <Plus className="w-3 h-3" /> Adicionar Show
                          </button>
                        )}
                      </div>

                      {/* Add/Edit Show Form */}
                      {(isShowFormOpen || editingShowId) && (
                      <div className="space-y-4 p-6 rounded-3xl bg-white/5 border border-white/10">
                        {statusMessage && (
                          <div className={`p-3 rounded-xl text-[10px] font-black tracking-widest uppercase text-center ${
                            statusMessage.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}>
                            {statusMessage.text}
                          </div>
                        )}
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-[10px] font-black tracking-[0.4em] text-brand-neon uppercase flex items-center gap-2">
                            {editingShowId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            {editingShowId ? 'Editar Show' : 'Novo Show'}
                          </h3>
                          <button 
                            onClick={() => {
                              setEditingShowId(null);
                              setIsShowFormOpen(false);
                              setNewShow({ date: '', time: '', venue: '', city: '', state: '', status: 'CONFIRMADO' });
                              setStatusMessage(null);
                            }}
                            className="text-[8px] font-black tracking-widest text-white/30 hover:text-white uppercase transition-colors"
                          >
                            Cancelar
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[8px] font-black tracking-widest text-white/40 uppercase ml-2">Data (ex: 15 MAI)</label>
                            <input 
                              type="text" 
                              value={newShow.date}
                              onChange={(e) => setNewShow({...newShow, date: e.target.value})}
                              placeholder="15 MAI"
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-brand-neon/50"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] font-black tracking-widest text-white/40 uppercase ml-2">Horário (ex: 22:00)</label>
                            <input 
                              type="text" 
                              value={newShow.time}
                              onChange={(e) => setNewShow({...newShow, time: e.target.value})}
                              placeholder="22:00"
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-brand-neon/50"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] font-black tracking-widest text-white/40 uppercase ml-2">Local</label>
                            <input 
                              type="text" 
                              value={newShow.venue}
                              onChange={(e) => setNewShow({...newShow, venue: e.target.value})}
                              placeholder="Correria Music Bar"
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-brand-neon/50"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] font-black tracking-widest text-white/40 uppercase ml-2">Cidade</label>
                            <input 
                              type="text" 
                              value={newShow.city}
                              onChange={(e) => setNewShow({...newShow, city: e.target.value})}
                              placeholder="Vila Velha"
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-brand-neon/50"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] font-black tracking-widest text-white/40 uppercase ml-2">Estado</label>
                            <input 
                              type="text" 
                              value={newShow.state}
                              onChange={(e) => setNewShow({...newShow, state: e.target.value})}
                              placeholder="ES"
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-brand-neon/50"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] font-black tracking-widest text-white/40 uppercase ml-2">Status</label>
                            <select 
                              value={newShow.status}
                              onChange={(e) => setNewShow({...newShow, status: e.target.value})}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-brand-neon/50 appearance-none cursor-pointer"
                            >
                              <option value="CONFIRMADO" className="bg-black">CONFIRMADO</option>
                              <option value="ESGOTADO" className="bg-black">ESGOTADO</option>
                              <option value="CANCELADO" className="bg-black">CANCELADO</option>
                              <option value="ÚLTIMOS INGRESSOS" className="bg-black">ÚLTIMOS INGRESSOS</option>
                            </select>
                          </div>
                        </div>
                        <button 
                          onClick={async () => {
                            if (!newShow.date || !newShow.venue || !newShow.city) {
                              setStatusMessage({ text: 'Preencha os campos obrigatórios', type: 'error' });
                              return;
                            }
                            setIsSaving(true);
                            setStatusMessage(null);
                            
                            try {
                              let error;
                              if (editingShowId) {
                                const { error: updateError } = await supabase
                                  .from('shows')
                                  .update({
                                    date: newShow.date,
                                    time: newShow.time,
                                    venue: newShow.venue,
                                    city: newShow.city,
                                    state: newShow.state,
                                    status: newShow.status
                                  })
                                  .eq('id', editingShowId);
                                error = updateError;
                              } else {
                                const { error: insertError } = await supabase
                                  .from('shows')
                                  .insert([newShow]);
                                error = insertError;
                              }

                              if (error) {
                                setStatusMessage({ text: 'Erro ao salvar: ' + error.message, type: 'error' });
                              } else {
                                setStatusMessage({ text: editingShowId ? 'Show atualizado com sucesso!' : 'Show cadastrado com sucesso!', type: 'success' });
                                setNewShow({ date: '', time: '', venue: '', city: '', state: '', status: 'CONFIRMADO' });
                                setEditingShowId(null);
                                setIsShowFormOpen(false);
                                fetchShows();
                                setTimeout(() => setStatusMessage(null), 3000);
                              }
                            } catch (err: any) {
                              setStatusMessage({ text: 'Erro inesperado: ' + err.message, type: 'error' });
                            } finally {
                              setIsSaving(false);
                            }
                          }}
                          disabled={isSaving}
                          className="w-full bg-brand-neon text-black font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-[10px] disabled:opacity-50"
                        >
                          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                          {editingShowId ? 'Atualizar Show' : 'Salvar Show'}
                        </button>
                      </div>
                      )}

                      {/* Shows List */}
                      <div className="space-y-4">
                        <div className="max-h-[400px] overflow-y-auto pr-2 space-y-3 scrollbar-hide">
                          {isLoadingShows ? (
                            <div className="flex justify-center py-8">
                              <Loader2 className="w-8 h-8 text-brand-neon animate-spin" />
                            </div>
                          ) : shows.length === 0 ? (
                            <p className="text-center text-white/20 text-[10px] py-8 uppercase font-black tracking-widest">Nenhum show cadastrado</p>
                          ) : (
                            shows.map((show) => (
                              <div key={show.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 group gap-4">
                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                  <div className="bg-brand-neon/10 rounded-lg p-2 min-w-[60px] text-center border border-brand-neon/20 flex flex-col">
                                    <span className="text-brand-neon font-black text-sm italic leading-none">{show.date.split(' ')[0]}</span>
                                    <span className="text-[7px] font-black text-white/40 tracking-widest uppercase">{show.date.split(' ')[1]}</span>
                                  </div>
                                  <div className="flex-1">
                                    <h4 className="font-black text-xs text-white uppercase italic leading-tight">{show.venue}</h4>
                                    <div className="flex flex-wrap items-center gap-2 mt-1">
                                      <p className="text-white/40 text-[8px] font-black tracking-widest uppercase">{show.city}, {show.state}</p>
                                      {show.time && (
                                        <span className="text-brand-neon text-[7px] font-black bg-brand-neon/10 px-1.5 py-0.5 rounded border border-brand-neon/20">{show.time}</span>
                                      )}
                                      <span className={`text-[7px] font-black px-1.5 py-0.5 rounded border ${
                                        show.status === 'CONFIRMADO' ? 'text-green-400 border-green-400/20 bg-green-400/10' :
                                        show.status === 'ESGOTADO' ? 'text-red-400 border-red-400/20 bg-red-400/10' :
                                        'text-yellow-400 border-yellow-400/20 bg-yellow-400/10'
                                      }`}>
                                        {show.status}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                                  {showDeleteConfirm === show.id ? (
                                    <div className="flex items-center gap-2">
                                      <button 
                                        onClick={async () => {
                                          try {
                                            const { error } = await supabase.from('shows').delete().eq('id', show.id);
                                            if (error) setStatusMessage({ text: 'Erro ao remover: ' + error.message, type: 'error' });
                                            else {
                                              setStatusMessage({ text: 'Show removido!', type: 'success' });
                                              fetchShows();
                                              setTimeout(() => setStatusMessage(null), 3000);
                                            }
                                          } catch (err: any) {
                                            setStatusMessage({ text: 'Erro ao remover: ' + err.message, type: 'error' });
                                          } finally {
                                            setShowDeleteConfirm(null);
                                          }
                                        }}
                                        className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-[8px] font-black uppercase tracking-widest hover:bg-red-600 transition-all"
                                      >
                                        Confirmar
                                      </button>
                                      <button 
                                        onClick={() => setShowDeleteConfirm(null)}
                                        className="px-3 py-1.5 rounded-lg bg-white/10 text-white/60 text-[8px] font-black uppercase tracking-widest hover:bg-white/20 transition-all"
                                      >
                                        Voltar
                                      </button>
                                    </div>
                                  ) : (
                                    <>
                                      <button 
                                        onClick={() => {
                                          setEditingShowId(show.id || null);
                                          setIsShowFormOpen(true);
                                          setNewShow({
                                            date: show.date,
                                            time: show.time || '',
                                            venue: show.venue,
                                            city: show.city,
                                            state: show.state,
                                            status: show.status || 'CONFIRMADO'
                                          });
                                          setStatusMessage(null);
                                          window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                        className="p-2 rounded-lg bg-white/5 hover:bg-brand-neon/20 text-white/40 hover:text-brand-neon transition-all"
                                      >
                                        <Edit2 className="w-4 h-4" />
                                      </button>
                                      <button 
                                        onClick={() => setShowDeleteConfirm(show.id)}
                                        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500/40 hover:text-red-500 transition-all"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    </>
                                  )}
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {adminTab === 'banda' && (
                    <div className="space-y-8">
                       {/* Top Action Bar */}
                       <div className="flex items-center justify-between">
                         <div className="space-y-1">
                           <h3 className="text-[10px] font-black tracking-[0.4em] text-brand-neon uppercase flex items-center gap-2">
                             <Users className="w-4 h-4" /> Integrantes Cadastrados
                           </h3>
                           <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest pl-6">Gerencie os membros da lineup oficial</p>
                         </div>
                         {!isMemberFormOpen && !editingMemberId && (
                           <button
                             onClick={() => setIsMemberFormOpen(true)}
                             className="bg-brand-neon text-black px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase hover:scale-105 transition-transform flex items-center gap-2"
                           >
                             <Plus className="w-3 h-3" /> Adicionar Integrante
                           </button>
                         )}
                       </div>

                       {/* Add/Edit Member Form Component */}
                       {(isMemberFormOpen || editingMemberId) && (
                         <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                           <MemberRegistration 
                             initialData={editingMemberId ? members.find(m => m.id === editingMemberId) : null}
                             onSuccess={() => {
                               fetchMembers();
                               setIsMemberFormOpen(false);
                               setEditingMemberId(null);
                             }}
                             onCancel={() => {
                               setIsMemberFormOpen(false);
                               setEditingMemberId(null);
                             }}
                           />
                         </div>
                       )}

                       {/* Members List */}
                       <div className="space-y-4">
                         <div className="max-h-[500px] overflow-y-auto pr-2 space-y-3 scrollbar-hide pb-10">
                           {isLoadingMembers ? (
                             <div className="space-y-3">
                               {[...Array(3)].map((_, i) => (
                                 <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 gap-4">
                                   <div className="flex items-center gap-4">
                                     <div className="w-12 h-12 rounded-xl skeleton" />
                                     <div className="space-y-2">
                                       <div className="h-3 w-24 skeleton rounded" />
                                       <div className="h-2 w-16 skeleton rounded" />
                                     </div>
                                   </div>
                                 </div>
                               ))}
                             </div>
                           ) : members.length === 0 ? (
                             <div className="p-12 rounded-3xl bg-white/5 border border-white/10 text-center">
                               <Users className="w-12 h-12 text-white/10 mx-auto mb-4" />
                               <p className="text-white/20 text-[10px] uppercase font-black tracking-widest leading-relaxed">Nenhum integrante cadastrado.<br/>Clique em "Adicionar" para começar.</p>
                             </div>
                           ) : (
                             <>
                               {members.map((member) => (
                               <div key={member.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 group gap-4 hover:border-brand-neon/30 transition-all">
                                 <div className="flex items-center gap-4">
                                   <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                                     <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                                   </div>
                                   <div>
                                     <h4 className="font-black text-xs text-white uppercase italic leading-tight">{member.name}</h4>
                                     <p className="text-brand-neon text-[8px] font-black tracking-widest uppercase mt-1">{member.role}</p>
                                   </div>
                                 </div>
                                 <div className="flex items-center gap-2">
                                   {memberDeleteConfirm === member.id ? (
                                     <div className="flex items-center gap-2">
                                       <button 
                                         onClick={() => handleDeleteMember(member.id)}
                                         disabled={isDeleting === member.id}
                                         className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-[8px] font-black uppercase tracking-widest hover:bg-red-600 transition-all disabled:opacity-50 flex items-center gap-1"
                                       >
                                         {isDeleting === member.id ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Sim'}
                                       </button>
                                       <button 
                                         onClick={() => setMemberDeleteConfirm(null)}
                                         className="px-3 py-1.5 rounded-lg bg-white/10 text-white/60 text-[8px] font-black uppercase tracking-widest hover:bg-white/20 transition-all"
                                       >
                                         Não
                                       </button>
                                     </div>
                                   ) : (
                                     <>
                                       <button 
                                         onClick={() => {
                                           setEditingMemberId(member.id);
                                           setIsMemberFormOpen(true);
                                           window.scrollTo({ top: 400, behavior: 'smooth' });
                                         }}
                                         className="p-2 rounded-lg bg-white/5 hover:bg-brand-neon/20 text-white/40 hover:text-brand-neon transition-all"
                                       >
                                         <Edit2 className="w-4 h-4" />
                                       </button>
                                       <button 
                                         onClick={() => setMemberDeleteConfirm(member.id)}
                                         className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500/40 hover:text-red-500 transition-all"
                                       >
                                         <Trash2 className="w-4 h-4" />
                                       </button>
                                     </>
                                   )}
                                 </div>
                               </div>
                               ))
                             }
                           </>
                         )}
                       </div>

                       {/* Danger Zone / Maintenance */}
                       <div className="p-6 rounded-3xl bg-red-500/5 border border-red-500/10">
                         <div className="flex items-center justify-between gap-4">
                           <div className="space-y-1">
                             <h4 className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-2">
                               <Shield className="w-3 h-3" /> Zona de Manutenção
                             </h4>
                             <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest">Remover dados inválidos ou "fantasmas" do banco</p>
                           </div>
                           <div className="flex gap-2">
                             <button 
                               onClick={async () => {
                                 if (window.confirm('Isso irá remover registros com nomes vazios ou nulos. Continuar?')) {
                                   try {
                                     const { error: membersErr } = await supabase.from('members').delete().or('name.eq.,name.is.null,name.eq.null,name.eq.undefined');
                                     const { error: productsErr } = await supabase.from('products').delete().or('name.eq.,name.is.null,name.eq.null,name.eq.undefined,price.lt.0.01');
                                     
                                     if (membersErr || productsErr) throw new Error('Falha parcial na limpeza. Verifique se o RLS do Supabase permite DELETE.');
                                     
                                     alert('Limpeza de registros inválidos concluída!');
                                     fetchMembers();
                                     fetchProducts();
                                   } catch (err: any) {
                                     alert('Erro na limpeza: ' + err.message);
                                   }
                                 }
                               }}
                               className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white border border-white/10 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all"
                             >
                               Limpar Inválidos
                             </button>
                             <button 
                               onClick={async () => {
                                 if (window.confirm('Isso irá remover duplicatas de integrantes e produtos (mesmo nome). Deseja continuar?')) {
                                   try {
                                     // Cleanup members
                                     const { data: mData } = await supabase.from('members').select('id, name');
                                     if (mData) {
                                       const seen = new Set();
                                       const toDelete: string[] = [];
                                       mData.forEach(m => {
                                         if (seen.has(m.name)) toDelete.push(m.id);
                                         else seen.add(m.name);
                                       });
                                       if (toDelete.length > 0) {
                                         await supabase.from('members').delete().in('id', toDelete);
                                       }
                                     }
                                     
                                     // Cleanup products
                                     const { data: pData } = await supabase.from('products').select('id, name');
                                     if (pData) {
                                       const seen = new Set();
                                       const toDelete: string[] = [];
                                       pData.forEach(p => {
                                         if (seen.has(p.name)) toDelete.push(p.id);
                                         else seen.add(p.name);
                                       });
                                       if (toDelete.length > 0) {
                                         await supabase.from('products').delete().in('id', toDelete);
                                       }
                                     }
                                     
                                     alert('Duplicatas removidas com sucesso!');
                                     fetchMembers();
                                     fetchProducts();
                                   } catch (err: any) {
                                     alert('Erro ao limpar duplicatas: ' + err.message);
                                   }
                                 }
                               }}
                               className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white border border-white/10 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all"
                             >
                               Limpar Duplicados
                             </button>
                             <button 
                               onClick={async () => {
                                 const password = window.prompt('Digite a senha para RESET TOTAL (Acao irreversivel):');
                                 if (password === 'DOGGBITE2026') {
                                   try {
                                     await supabase.from('members').delete().neq('id', '00000000-0000-0000-0000-000000000000');
                                     await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000');
                                     await supabase.from('shows').delete().neq('id', '00000000-0000-0000-0000-000000000000');
                                     alert('Reset total concluído.');
                                     fetchMembers();
                                     fetchProducts();
                                     fetchShows();
                                   } catch (err: any) {
                                     alert('Erro no reset: ' + err.message);
                                   }
                                 } else if (password !== null) {
                                   alert('Senha incorreta.');
                                 }
                               }}
                               className="px-4 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all"
                             >
                               Reset Total
                             </button>
                           </div>
                         </div>
                       </div>
                    </div>
                  </div>
                )}

                  {adminTab === 'merchan' && (
                    <div className="space-y-8">
                  {/* Top Action Bar */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-[10px] font-black tracking-[0.4em] text-brand-neon uppercase flex items-center gap-2">
                      <Shirt className="w-4 h-4" /> Produtos Cadastrados
                    </h3>
                    {!isProductFormOpen && !editingProductId && (
                      <button
                        onClick={() => setIsProductFormOpen(true)}
                        className="bg-brand-neon text-black px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase hover:scale-105 transition-transform flex items-center gap-2"
                      >
                        <Plus className="w-3 h-3" /> Adicionar Produto
                      </button>
                    )}
                  </div>

                  {(isProductFormOpen || editingProductId) && (
                    <ProductRegistration 
                      onSuccess={() => {
                        fetchProducts();
                        setEditingProductId(null);
                        setIsProductFormOpen(false);
                      }} 
                      initialData={editingProductId ? products.find(p => p.id === editingProductId) : null}
                      onCancel={() => {
                        setEditingProductId(null);
                        setIsProductFormOpen(false);
                      }}
                    />
                  )}

                  {/* Products List */}
                  <div className="space-y-4">
                    <div className="max-h-[500px] overflow-y-auto pr-2 space-y-3 custom-scrollbar pb-10">
                      {isLoadingProducts ? (
                        <div className="space-y-3">
                          {[...Array(2)].map((_, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 gap-4">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl skeleton" />
                                <div className="space-y-2">
                                  <div className="h-3 w-24 skeleton rounded" />
                                  <div className="h-2 w-16 skeleton rounded" />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : products.length === 0 ? (
                        <p className="text-center text-white/20 text-[10px] py-8 uppercase font-black tracking-widest">Nenhum produto cadastrado</p>
                      ) : (
                        <>
                          {products.map((product) => (
                          <div key={product.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 group gap-4">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <h4 className="font-black text-xs text-white uppercase italic leading-tight">{product.name}</h4>
                                <p className="text-brand-neon text-[8px] font-black tracking-widest uppercase mt-1">R$ {Number(product.price).toFixed(2).replace('.', ',')}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {productDeleteConfirm === product.id ? (
                                <div className="flex items-center gap-2">
                                  <button 
                                    onClick={() => handleDeleteProduct(product.id)}
                                    disabled={isDeleting === product.id}
                                    className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-[8px] font-black uppercase tracking-widest hover:bg-red-600 transition-all disabled:opacity-50 flex items-center gap-1"
                                  >
                                    {isDeleting === product.id ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Sim'}
                                  </button>
                                  <button 
                                    onClick={() => setProductDeleteConfirm(null)}
                                    className="px-3 py-1.5 rounded-lg bg-white/10 text-white/60 text-[8px] font-black uppercase tracking-widest hover:bg-white/20 transition-all"
                                  >
                                    Não
                                  </button>
                                </div>
                              ) : (
                                <>
                                  <button 
                                    onClick={() => {
                                      setEditingProductId(product.id);
                                      setIsProductFormOpen(true);
                                      window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    className="p-2 rounded-lg bg-white/5 hover:bg-brand-neon/20 text-white/40 hover:text-brand-neon transition-all"
                                  >
                                    <Edit2 className="w-4 h-4" />
                                  </button>
                                  <button 
                                    onClick={() => setProductDeleteConfirm(product.id)}
                                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500/40 hover:text-red-500 transition-all"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                          ))}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="admin-login"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-black/60 backdrop-blur-2xl rounded-[40px] p-10 border border-brand-neon/30 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col items-center gap-8"
              >
                <div className="w-20 h-20 rounded-3xl bg-brand-neon/10 border border-brand-neon/20 flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.1)]">
                  <ShieldAlert className="w-10 h-10 text-brand-neon" />
                </div>
                
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-black tracking-tighter text-white uppercase italic">Acesso Restrito</h2>
                  <p className="text-white/40 text-[10px] font-black tracking-[0.3em] uppercase">Área do Administrador</p>
                </div>

                <div className="w-full space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-brand-neon/60 uppercase ml-2">Email</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                      <input 
                        type="email" 
                        placeholder="ADMIN@EMAIL.COM"
                        value={adminCredentials.email}
                        onChange={(e) => setAdminCredentials({...adminCredentials, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-white/10 focus:border-brand-neon/50 focus:bg-brand-neon/5 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-brand-neon/60 uppercase ml-2">Senha</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        value={adminCredentials.password}
                        onChange={(e) => setAdminCredentials({...adminCredentials, password: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-white/10 focus:border-brand-neon/50 focus:bg-brand-neon/5 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={async () => {
                    setIsAuthenticating(true);
                    try {
                      const { error } = await supabase.auth.signInWithPassword({
                        email: adminCredentials.email,
                        password: adminCredentials.password,
                      });
                      
                      if (error) throw error;
                      setIsLoggedIn(true);
                    } catch (error: any) {
                      alert('Erro ao entrar: ' + error.message);
                    } finally {
                      setIsAuthenticating(false);
                    }
                  }}
                  disabled={isAuthenticating}
                  className="w-full bg-brand-neon text-black font-black py-5 rounded-2xl shadow-[0_10px_30px_rgba(57,255,20,0.3)] hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-xs disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isAuthenticating ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Entrar no Sistema'}
                </button>

                <button 
                  onClick={() => setIsAdminMode(false)}
                  className="text-[10px] font-black tracking-widest text-white/30 hover:text-white transition-colors uppercase"
                >
                  Voltar para o App
                </button>
              </motion.div>
            )
          ) : (
            <motion.div
              key={activeTab}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
              {activeTab === 'home' && (
                <div className="flex flex-col items-center justify-center w-full space-y-3 md:space-y-12">
                  <div className="w-full max-w-4xl space-y-3 md:space-y-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between px-6 gap-2 md:gap-6">
                      <div className="space-y-0.5 md:space-y-2">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-6 md:w-12 h-[2px] bg-brand-neon" />
                          <h3 className="text-[10px] md:text-[14px] font-black tracking-[0.3em] md:tracking-[0.6em] text-brand-neon uppercase">
                            DOGGBITE PLAYER
                          </h3>
                        </div>
                        <p className="text-[7px] md:text-[10px] font-black text-white/30 tracking-[0.2em] md:tracking-[0.4em] uppercase ml-8 md:ml-15">
                          A MORDIDA MAIS RAIVOSA DO HARDCORE
                        </p>
                      </div>
                      <div className="flex items-center justify-between md:justify-end gap-4 md:gap-6">
                        <div className="text-left md:text-right">
                          <p className="text-[7px] md:text-[10px] font-black text-white/10 uppercase tracking-widest">Status</p>
                          <p className="text-[7px] md:text-[10px] font-black text-brand-neon/80 uppercase tracking-widest">ONLINE</p>
                        </div>
                        <div className="flex gap-1">
                          {[...Array(3)].map((_, i) => (
                            <motion.div 
                              key={i}
                              animate={{ opacity: [0.2, 1, 0.2] }}
                              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                              className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-brand-neon" 
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <MusicPlayerCard 
                      songs={SONGS}
                      currentIndex={currentSongIndex}
                      setCurrentIndex={setCurrentSongIndex}
                      isPlaying={isPlaying}
                      setIsPlaying={setIsPlaying}
                      progress={progress}
                      setProgress={setProgress}
                      duration={duration}
                      currentTime={currentTime}
                      onSeek={onSeek}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'events' && (
                <div className="bg-black/40 backdrop-blur-[10px] rounded-[32px] p-6 border border-brand-neon/30 shadow-[inset_0_0_20px_rgba(57,255,20,0.15),_0_0_40px_rgba(0,0,0,0.8)] space-y-4">
                  <h3 className="text-[10px] font-black tracking-[0.4em] text-brand-neon uppercase mb-6 px-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Agenda de Shows
                  </h3>
                  <div className="grid gap-4">
                    {isLoadingShows ? (
                      <div className="flex justify-center py-12">
                        <Loader2 className="w-10 h-10 text-brand-neon animate-spin" />
                      </div>
                    ) : shows.length === 0 ? (
                      <div className="text-center py-12 space-y-4">
                        <p className="text-white/20 text-[10px] uppercase font-black tracking-[0.4em]">Nenhum show agendado no momento</p>
                      </div>
                    ) : (
                      shows.map((show, index) => (
                        <motion.div
                          key={show.id || index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <GlassCard className="flex items-center justify-between group hover:bg-brand-neon/5 p-4">
                            <div className="flex items-center gap-4">
                              <div className="flex flex-col items-center justify-center bg-brand-neon/10 rounded-xl p-3 min-w-[70px] border border-brand-neon/20">
                                <span className="text-brand-neon font-black text-lg italic leading-none">{show.date.split(' ')[0]}</span>
                                <span className="text-[8px] font-black text-white/40 tracking-widest">{show.date.split(' ')[1]}</span>
                              </div>
                              <div>
                                <h4 className="font-display font-black text-lg italic uppercase tracking-tight group-hover:text-brand-neon transition-colors">{show.venue}</h4>
                                <div className="flex items-center gap-3">
                                  <p className="text-white/40 text-[8px] font-black tracking-widest uppercase">{show.city}, {show.state}</p>
                                  {show.time && (
                                    <div className="flex items-center gap-1 text-brand-neon">
                                      <Zap className="w-2.5 h-2.5" />
                                      <span className="text-[9px] font-black italic">{show.time}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="hidden sm:block">
                              <span className={`text-[8px] font-black tracking-[0.2em] px-3 py-1 rounded-full border ${
                                show.status === 'CONFIRMADO' ? 'border-brand-neon text-brand-neon' : 'border-white/20 text-white/20'
                              }`}>
                                {show.status}
                              </span>
                            </div>
                          </GlassCard>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'media' && (
                <div className="w-full px-[2.5%] space-y-8">
                  {/* Main Video Card (Player) */}
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={selectedVideo.id}
                      layoutId={selectedVideo.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ 
                        layout: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
                        opacity: { duration: 0.4 }
                      }}
                      className="relative z-20 w-full"
                    >
                      {/* Video Player Container */}
                      <div className="relative w-full aspect-video rounded-[15px] overflow-hidden bg-[#022c16]/60 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(162,255,0,0.1)]">
                        <YouTubeWidget videoId={selectedVideo.id} />
                        
                        {/* CRT & Texture Overlays */}
                        <div className="absolute inset-0 pointer-events-none crt-lines opacity-10" />
                        <div className="absolute inset-0 pointer-events-none rustic-texture opacity-20" />
                        
                        {/* New Drop Badge (Inside) */}
                        {selectedVideo.isNew && (
                          <div className="absolute top-4 left-4 z-30">
                            <div className="bg-brand-neon text-black text-[8px] font-black px-2 py-1 rounded-sm shadow-[0_0_10px_rgba(162,255,0,0.5)] uppercase tracking-tighter">
                              NEW DROP
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Info Below Video */}
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <h2 className="text-2xl md:text-4xl lg:text-5xl font-black italic uppercase text-white tracking-tight leading-tight">
                              {selectedVideo.title}
                            </h2>
                          </div>
                          
                          <div className="text-right">
                            <span className="font-mono text-xs md:text-sm text-brand-neon tracking-widest">
                              00:00 / {selectedVideo.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Secondary Video Cards */}
                  <div className="space-y-4">
                    <h3 className="text-[9px] sm:text-[10px] font-black tracking-[0.4em] text-white/40 uppercase px-2">
                      Outros Vídeos
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {YOUTUBE_VIDEOS.filter(v => v.id !== selectedVideo.id).map((video) => (
                        <motion.button
                          key={video.id}
                          layoutId={video.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedVideo(video)}
                          className="relative group text-left flex flex-col"
                        >
                          {/* Glassmorphism Thumbnail */}
                          <div className="aspect-video relative rounded-xl overflow-hidden border border-white/10 glass shadow-lg">
                            <img 
                              src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`} 
                              alt={video.title}
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-8 h-8 rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center bg-white/10 group-hover:bg-brand-neon group-hover:text-black transition-all">
                                <Play className="w-3 h-3 fill-current" />
                              </div>
                            </div>
                          </div>
                          
                          {/* Text Below (Not cut) */}
                          <div className="mt-2 px-1">
                            <h4 className="text-[9px] sm:text-[10px] md:text-xs font-black italic uppercase text-white/60 group-hover:text-white transition-colors truncate tracking-[0.1em]">
                              {video.title}
                            </h4>
                            <p className="text-[7px] sm:text-[8px] font-mono text-brand-neon/60 mt-0.5">
                              {video.duration}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'shop' && (
                <StorePage 
                  products={products} 
                  isLoading={isLoadingProducts} 
                  onBuy={(product) => {
                    setSelectedProduct(product);
                    setIsCheckoutOpen(true);
                  }}
                />
              )}

              {activeTab === 'band' && (
                <div className="bg-black/40 backdrop-blur-[10px] rounded-[32px] p-6 border border-brand-neon/30 shadow-[inset_0_0_20px_rgba(57,255,20,0.15),_0_0_40px_rgba(0,0,0,0.8)] space-y-8">
                  {selectedMember ? (
                    <div className="space-y-6">
                      <button 
                        onClick={() => setSelectedMember(null)}
                        className="flex items-center gap-2 text-brand-neon text-xs font-black tracking-widest uppercase hover:opacity-80 transition-opacity"
                      >
                        <ChevronLeft className="w-4 h-4" /> Voltar
                      </button>
                      
                      <div className="flex flex-col md:flex-row gap-8">
                        <div className="w-full md:w-1/2">
                          <MemberCarousel 
                            images={selectedMember.gallery && selectedMember.gallery.length > 0 ? selectedMember.gallery : [selectedMember.image_url]} 
                            name={selectedMember.name}
                            role={selectedMember.role}
                          />
                        </div>
                        <div className="w-full md:w-1/2 space-y-4">
                          <h2 className="text-3xl font-black italic uppercase text-white">{selectedMember.name}</h2>
                          <p className="text-brand-neon font-black tracking-widest uppercase text-sm">{selectedMember.role}</p>
                          
                          {selectedMember.description && (
                            <div className="pt-4 border-t border-white/10">
                              <h3 className="text-xs font-black text-white/40 tracking-widest uppercase mb-2">Sobre</h3>
                              <p className="text-sm text-white/70 leading-relaxed whitespace-pre-wrap">
                                {selectedMember.description}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {isLoadingMembers ? (
                        <>
                          <MemberSkeleton />
                          <MemberSkeleton />
                          <MemberSkeleton />
                          <MemberSkeleton />
                        </>
                      ) : members.length === 0 ? (
                        <div className="col-span-full text-center py-12">
                          <p className="text-white/20 text-[10px] uppercase font-black tracking-[0.4em]">Nenhum integrante cadastrado</p>
                        </div>
                      ) : (
                        <>
                          {isSaving && <MemberSkeleton />}
                          {members.map((member, index) => (
                            <motion.div
                              key={member.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              onClick={() => setSelectedMember(member)}
                              className="cursor-pointer"
                            >
                              <GlassCard className="group hover:bg-brand-neon/5 p-0 overflow-hidden border-white/5 hover:border-brand-neon/30 transition-all">
                                <MemberCarousel 
                                  images={member.gallery && member.gallery.length > 0 ? member.gallery : [member.image_url]} 
                                  name={member.name}
                                  role={member.role}
                                />
                                <div className="p-4 bg-black/40">
                                  <h4 className="text-xl font-black italic uppercase text-white leading-none group-hover:text-brand-neon transition-colors">{member.name}</h4>
                                  <p className="text-brand-neon text-[8px] font-black tracking-[0.3em] uppercase mt-1">{member.role}</p>
                                </div>
                              </GlassCard>
                            </motion.div>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

          {/* Spacer for fixed footer */}
          <div className="h-12" />
        </div>
      </main>

      <AnimatePresence>
        {activeTab !== 'home' && activeTab !== 'media' && isPlayerActive && (
          <MiniPlayer 
            currentSong={SONGS[currentSongIndex]} 
            isPlaying={isPlaying} 
            setIsPlaying={setIsPlaying} 
            progress={progress}
            onSeek={onSeek}
            onNext={() => setCurrentSongIndex((prev) => (prev + 1) % SONGS.length)}
            onPrev={() => setCurrentSongIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length)}
            onClose={() => {
              setIsPlaying(false);
              setIsPlayerActive(false);
              if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
              }
            }}
          />
        )}
      </AnimatePresence>

      <audio 
        ref={audioRef}
        key={currentSongIndex}
        src={SONGS[currentSongIndex].audio}
        onTimeUpdate={onTimeUpdate}
        onEnded={onEnded}
        onLoadedMetadata={onTimeUpdate}
        onError={(e) => console.error("Audio error at index", currentSongIndex, e)}
      />

      {/* Fixed Footer Copyright - Slightly above navbar */}
      <div className="fixed bottom-24 left-0 w-full text-center pointer-events-none z-40 opacity-20">
        <p className="text-[7px] font-black tracking-[0.5em] text-white uppercase">
          © 2026 DOGGBITE • BRAZIL
        </p>
      </div>

      {/* Bottom Navigation Bar - Fixed */}
      <AnimatePresence>
        {(!isAdminMode || isLoggedIn) && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-max"
          >
            <div className="bg-black/60 backdrop-blur-[12px] px-2 md:px-6 py-2 rounded-full flex gap-1 md:gap-6 items-center shadow-[0_15px_35px_rgba(0,0,0,0.8)] border border-brand-neon/30 relative max-w-[95vw]">
              {(isAdminMode ? ADMIN_TABS : TABS).map((tab) => {
                const isActive = (isAdminMode ? adminTab : activeTab) === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                    if (isAdminMode) {
                      setAdminTab(tab.id as any);
                    } else {
                      setActiveTab(tab.id);
                      setSelectedMember(null);
                    }
                  }}
                    className="relative flex flex-col items-center justify-center group min-w-[52px] md:min-w-[64px] h-12 transition-all duration-500"
                  >
                    <motion.div 
                      animate={{ 
                        scale: isActive ? 1.2 : 1,
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={`flex items-center justify-center z-10 ${
                        isActive 
                          ? 'text-brand-neon drop-shadow-[0_0_12px_rgba(57,255,20,0.7)]' 
                          : 'text-white/40 group-hover:text-white'
                      }`}
                    >
                      <div className="relative">
                        {React.cloneElement(tab.icon as React.ReactElement, { 
                          className: "w-5 h-5 md:w-6 h-6",
                          fill: isActive ? "currentColor" : "none",
                          strokeWidth: isActive ? 1.5 : 2
                        })}
                      </div>
                    </motion.div>
                    
                    <AnimatePresence initial={false}>
                      {!isActive && (
                        <motion.span 
                          initial={{ opacity: 0, height: 0, scale: 0.8 }}
                          animate={{ opacity: 1, height: 'auto', scale: 1 }}
                          exit={{ opacity: 0, height: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          className="text-[6px] md:text-[8px] font-black font-sans tracking-[0.05em] text-[#555555] group-hover:text-white uppercase overflow-hidden whitespace-nowrap mt-0.5"
                        >
                          {tab.label}
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {isActive && (
                      <motion.div 
                        layoutId="active-circle"
                        className="absolute inset-0 m-auto w-8 h-8 md:w-9 md:h-9 bg-brand-neon/10 rounded-full -z-10 border border-brand-neon/20 shadow-[0_0_15px_rgba(57,255,20,0.05)]"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Checkout Modal - Rendered at root for maximum z-index and no clipping */}
      {selectedProduct && (
        <CheckoutModal 
          product={selectedProduct}
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
        />
      )}
    </div>
    </>
  );
}
