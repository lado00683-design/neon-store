/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { initialApps } from './data';
import { AppData, DeveloperSettings } from './types';
import { auth, database } from './firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { ref, onValue, set, get } from 'firebase/database';
import { 
  Bell, 
  ChevronRight, 
  Download, 
  Settings, 
  MonitorSmartphone, 
  CalendarDays, 
  History, 
  Plus, 
  Save, 
  X,
  UploadCloud,
  Layers,
  Github,
  Instagram,
  Link as LinkIcon,
  Twitter,
  Globe,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ViewMode = 'home' | 'detail' | 'dashboard';

export default function App() {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  
  const [apps, setApps] = useState<AppData[]>(initialApps);

  const [devSettings, setDevSettings] = useState<DeveloperSettings>({ 
      linkHubUrl: 'https://beacons.ai/titianartstudio',
      profileImageUrl: 'https://images.unsplash.com/photo-1618424181497-157f25b6ce5e?w=800&q=80&fit=crop',
      supportUrl: 'https://buymeacoffee.com/',
      globalAnnouncement: 'مرحباً بك في متجر التطبيقات! استكشف أحدث مشاريعنا.',
      showAnnouncement: true
  });
  
  const [view, setView] = useState<ViewMode>('home');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      // Check if logged in and if uid matches the authorized admin
      if (user && user.uid === 'Pi4RTIMvcScesVLG3IchsNKOdqz2') {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    });
    
    // Simulate initial loading time for 1.5s
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 1500);

    return () => {
      unsubAuth();
      clearTimeout(timer);
    };
  }, []);

  // Fetch data from Firebase
  useEffect(() => {
    const appsRef = ref(database, 'apps');
    const devSettingsRef = ref(database, 'devSettings');

    const unsubApps = onValue(appsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setApps(Object.values(data));
      } else {
        // Fallback to initial apps if db is empty
        setApps(initialApps);
      }
    });

    const unsubDevSettings = onValue(devSettingsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setDevSettings(data);
      }
    });

    return () => {
      unsubApps();
      unsubDevSettings();
    };
  }, []);

  // Only store to DB when changing via Dashboard
  const saveAppsToFirebase = async (newApps: AppData[]) => {
    setApps(newApps);
    if (!isAuthenticated) return;
    await set(ref(database, 'apps'), newApps);
  };

  const saveSettingsToFirebase = async (newSettings: DeveloperSettings) => {
    setDevSettings(newSettings);
    if (!isAuthenticated) return;
    await set(ref(database, 'devSettings'), newSettings);
  };

  const [showNotification, setShowNotification] = useState(devSettings.showAnnouncement);

  useEffect(() => {
    setShowNotification(devSettings.showAnnouncement);
  }, [devSettings.showAnnouncement]);

  const selectedApp = apps.find(app => app.id === selectedAppId);

  const navigateTo = (newView: ViewMode, appId?: string) => {
    setView(newView);
    if (appId) setSelectedAppId(appId);
    else setSelectedAppId(null);
  };

  if (isInitialLoading) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050508]">
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 rounded-xl border-4 border-cyan-500/30 animate-[spin_3s_linear_infinite]" />
            <div className="absolute inset-2 rounded-xl border-4 border-fuchsia-500/50 animate-[spin_2s_linear_infinite_reverse]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Layers className="w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full" />
          </div>
          <h1 className="text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 animate-pulse">
            NEON STORE
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative w-full selection:bg-fuchsia-500/30">
      
      {/* Background Effect */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-900/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-violet-900/10 blur-[100px]" />
      </div>

      {/* Notification Banner */}
      <AnimatePresence>
        {showNotification && devSettings.showAnnouncement && view !== 'dashboard' && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gradient-to-r from-cyan-600 to-fuchsia-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.4)] relative z-50"
          >
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 animate-bounce shrink-0" />
                <span className="font-semibold text-sm sm:text-base">{devSettings.globalAnnouncement}</span>
              </div>
              <button onClick={() => setShowNotification(false)} className="p-1 hover:bg-white/20 rounded-full transition-colors shrink-0">
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 glass-card border-x-0 border-t-0 shadow-lg shadow-black/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => navigateTo('home')}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 p-[2px] shadow-[0_0_15px_rgba(34,211,238,0.5)] group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#050508] rounded-[10px] flex items-center justify-center">
                <Layers className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              NEON <span className="neon-text">STORE</span>
            </h1>
          </div>
          
          <button 
            onClick={() => {
              if (isAuthenticated) {
                navigateTo('dashboard');
              } else {
                setShowLoginModal(true);
              }
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/5 text-slate-400 hover:text-cyan-400 transition-colors tooltip-trigger"
            aria-label="لوحة التحكم"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 relative">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col gap-16"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {apps.map(app => (
                  <AppCard key={app.id} app={app} onClick={() => navigateTo('detail', app.id)} />
                ))}
              </div>
              
              {/* About the Developer Section */}
              <DeveloperSection devSettings={devSettings} />
            </motion.div>
          )}

          {view === 'detail' && selectedApp && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <AppDetail app={selectedApp} onBack={() => navigateTo('home')} />
            </motion.div>
          )}

          {view === 'dashboard' && isAuthenticated && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Dashboard 
                apps={apps} 
                setApps={saveAppsToFirebase} 
                onBack={() => navigateTo('home')} 
                devSettings={devSettings} 
                setDevSettings={saveSettingsToFirebase} 
                onLogout={async () => {
                  await signOut(auth);
                  setIsAuthenticated(false);
                  navigateTo('home');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showLoginModal && (
          <LoginModal 
            onClose={() => setShowLoginModal(false)}
            onLogin={() => {
              localStorage.setItem('neonDeveloperAuth', 'true');
              setIsAuthenticated(true);
              setShowLoginModal(false);
              navigateTo('dashboard');
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ------ Components ------ //

function DeveloperSection({ devSettings }: { devSettings: DeveloperSettings }) {
  // If you add more links here in the future, the UI will automatically adapt
  const extraLinks = [
    // { type: 'instagram', url: 'https://instagram.com/yourprofile', icon: Instagram },
    // { type: 'github', url: 'https://github.com/yourprofile', icon: Github },
    // { type: 'twitter', url: 'https://twitter.com/yourprofile', icon: Twitter },
  ];

  const socialLinks = [
    { type: 'linkhub', url: devSettings.linkHubUrl, icon: LinkIcon },
    ...extraLinks
  ].filter(link => link.url && link.url.trim() !== '');

  return (
    <div className="glass-card neon-border rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden mt-4 mb-4">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-cyan-500/5 to-fuchsia-500/5 pointer-events-none" />
      
      <div className="relative z-10 w-32 h-32 md:w-40 md:h-40 shrink-0 rounded-full overflow-hidden border-2 border-fuchsia-500/30 p-1 shadow-[0_0_20px_rgba(217,70,239,0.3)]">
        <div className="w-full h-full rounded-full overflow-hidden bg-black/50">
          <img src={devSettings.profileImageUrl || "https://images.unsplash.com/photo-1618424181497-157f25b6ce5e?w=800&q=80&fit=crop"} alt="Loucif Mohammed Logo" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1618424181497-157f25b6ce5e?w=800&q=80&fit=crop'; }} />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-right flex-1">
        <h2 className="text-3xl font-extrabold mb-1 bg-clip-text text-transparent bg-gradient-to-l from-white to-slate-400">
          Loucif Mohammed
          <span className="block text-sm font-medium text-cyan-400 mt-2 tracking-wide">Titian Art Studio</span>
        </h2>
        <h3 className="text-lg text-fuchsia-300 font-bold mb-4">Lead Developer & Digital Artist</h3>
        
        <p className="text-slate-300 max-w-2xl text-base md:text-lg mb-6 leading-relaxed">
          A passionate graphic designer and developer focused on merging artistic vision with functional mobile applications.
        </p>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 justify-center md:justify-start w-full">
          {devSettings.supportUrl && devSettings.supportUrl.trim() !== '' && (
            <a href={devSettings.supportUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 bg-[#FFDD00] hover:bg-[#FFEA5C] text-black font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-[0_0_15px_rgba(255,221,0,0.3)]">
              <span className="w-5 h-5 flex items-center justify-center text-xl">☕</span>
              <span>دعم المطور</span>
            </a>
          )}
          
          <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
            {socialLinks.map((link, idx) => {
            const Icon = link.icon;
            // Generate glowing colors dynamically based on index to mix cyan and fuchsia
            const glowClass = idx % 2 === 0 ? "hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] text-cyan-200 hover:text-cyan-400" : "hover:border-fuchsia-400/50 hover:shadow-[0_0_15px_rgba(217,70,239,0.4)] text-fuchsia-200 hover:text-fuchsia-400";
            
            return (
              <a 
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-12 h-12 rounded-full glass-card flex items-center justify-center transition-all duration-300 border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0)] ${glowClass} hover:-translate-y-1`} 
                aria-label={link.type}
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
          </div>
        </div>
      </div>
    </div>
  );
}

function AppCard({ app, onClick }: { app: AppData, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="glass-card neon-border rounded-2xl p-5 cursor-pointer group flex items-center gap-5 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-fuchsia-500/0 group-hover:from-cyan-500/10 group-hover:to-fuchsia-500/10 transition-all duration-500 z-0" />
      
      <div className="relative z-10 w-20 h-20 shrink-0 rounded-2xl overflow-hidden shadow-lg border border-white/10 group-hover:shadow-[0_0_15px_rgba(217,70,239,0.3)] transition-all">
        <img src={app.iconUrl} alt={app.name} className="w-full h-full object-cover" />
      </div>
      
      <div className="relative z-10 flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-xl font-bold truncate text-slate-100">{app.name}</h3>
          {app.status === 'Beta' && (
            <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">Beta</span>
          )}
          {app.status === 'Coming Soon' && (
            <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider bg-slate-500/20 text-slate-300 border border-slate-500/30">قريباً</span>
          )}
          {app.hasNewUpdate && app.status === 'Live' && (
            <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_8px_rgba(217,70,239,0.8)] animate-pulse" title="تحديث جديد!" />
          )}
        </div>
        <p className="text-sm text-cyan-400 font-medium mb-1">{app.version}</p>
        <p className="text-xs text-slate-400 line-clamp-1">{app.description}</p>
      </div>
    </div>
  );
}

function AppDetail({ app, onBack }: { app: AppData, onBack: () => void }) {
  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Back button */}
      <button 
        onClick={onBack}
        className="flex items-center w-fit gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
        <span>العودة للمتجر</span>
      </button>

      {/* Main Header */}
      <div className="glass-card neon-border rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-8 items-start sm:items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-cyan-500/5 to-fuchsia-500/5 pointer-events-none" />
        
        <div className="w-32 h-32 shrink-0 rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative z-10">
          <img src={app.iconUrl} alt={app.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 relative z-10 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-l from-white to-slate-400">{app.name}</h1>
              <div className="flex items-center gap-4 text-sm font-medium">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {app.version}
                </span>
                {app.status === 'Beta' && (
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                    نسخة المطورين
                  </span>
                )}
                {app.status === 'Coming Soon' && (
                  <span className="px-3 py-1 rounded-full bg-slate-500/20 text-slate-300 border border-slate-500/30 flex items-center gap-1">
                    قيد الإنشاء
                  </span>
                )}
                {app.hasNewUpdate && app.status === 'Live' && (
                  <span className="px-3 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
                    تحديث متوفر
                  </span>
                )}
              </div>
            </div>
            
            <a 
              href={app.status === 'Coming Soon' ? undefined : app.downloadUrl}
              target={app.status === 'Coming Soon' ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`group relative inline-flex items-center justify-center gap-2 px-8 py-4 font-bold rounded-xl transition-all w-full sm:w-auto overflow-hidden text-lg ${app.status === 'Coming Soon' ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700' : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_20px_rgba(8,145,178,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:-translate-y-1'}`}
              onClick={(e) => { if(app.status === 'Coming Soon') e.preventDefault(); }}
            >
              {app.status === 'Coming Soon' ? (
                <span>غير متوفر للتحميل</span>
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-out" />
                  <Download className="w-6 h-6" />
                  <span>تحميل APK</span>
                </>
              )}
            </a>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-slate-400 text-sm mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-cyan-500/60" /> 
              <span>تاريخ التحديث: <span className="text-slate-200">{app.updateDate}</span></span>
            </div>
            <div className="flex items-center gap-2">
              <MonitorSmartphone className="w-5 h-5 text-fuchsia-500/60" /> 
              <span>متطلبات التشغيل: <span className="text-slate-200 text-left dir-ltr inline-block">{app.os}</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          {/* Slider / Gallery */}
          {app.gallery.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-1 h-6 bg-cyan-500 rounded-full block" />
                لقطات الشاشة
              </h2>
              <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar">
                {app.gallery.map((img, idx) => (
                  <div key={idx} className="shrink-0 w-[240px] h-[400px] sm:w-[280px] sm:h-[500px] rounded-2xl overflow-hidden glass-card snap-center border border-white/10 group">
                    <img src={img} alt={`Screenshot ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 border border-white/5">
             <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-1 h-6 bg-fuchsia-500 rounded-full block" />
                وصف التطبيق
              </h2>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line text-lg">
                {app.description}
              </p>
          </div>
        </div>

        {/* Changelog Sidebar */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
             <span className="w-1 h-6 bg-violet-500 rounded-full block" />
             الجديد في هذا الإصدار
          </h2>
          <div className="glass-card rounded-2xl p-6 border border-white/10 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-violet-500/10 blur-3xl rounded-full" />
            <ul className="space-y-4 relative z-10">
              {app.changelog.map((log, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-300">
                  <div className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span className="leading-relaxed">{log}</span>
                </li>
              ))}
              {app.changelog.length === 0 && (
                <li className="text-slate-500 italic text-center py-4">لم يتم تقديم ملاحظات إصدار</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ apps, setApps, onBack, devSettings, setDevSettings, onLogout }: { apps: AppData[], setApps: (a: AppData[]) => void, onBack: () => void, devSettings: DeveloperSettings, setDevSettings: (s: DeveloperSettings) => void, onLogout: () => void }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const handleEdit = (id: string) => {
    setEditingId(id);
  };

  const handleCreate = () => {
      const newApp: AppData = {
      id: `app-${Date.now()}`,
      name: "تطبيق جديد",
      iconUrl: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=128&h=128&fit=crop",
      version: "v1.0.0",
      updateDate: new Date().toISOString().split('T')[0],
      os: "Android 8.0+",
      description: "وصف التطبيق هنا...",
      gallery: [],
      changelog: [],
      downloadUrl: "https://github.com/example/release",
      hasNewUpdate: false,
      status: "Beta"
    };
    setApps([...apps, newApp]);
    setEditingId(newApp.id);
  };

  const handleDelete = (id: string) => {
    if(confirm("هل أنت متأكد من حذف هذا التطبيق؟")) {
      setApps(apps.filter(a => a.id !== id));
      if (editingId === id) setEditingId(null);
    }
  };

  const handleSave = (updatedApp: AppData) => {
    setApps(apps.map(a => a.id === updatedApp.id ? updatedApp : a));
    setEditingId(null);
  };

  const editingApp = apps.find(a => a.id === editingId);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors bg-white/5 px-4 py-2 rounded-lg"
          >
            <ChevronRight className="w-5 h-5" />
            <span>العودة للمتجر</span>
          </button>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-rose-400 hover:text-rose-300 transition-colors bg-white/5 hover:bg-rose-500/10 px-4 py-2 rounded-lg ml-auto sm:ml-0"
          >
            <LogOut className="w-5 h-5" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-center">
          منصة إدارة التطبيقات
        </h2>
      </div>

      {!editingId ? (
        <div className="space-y-8">
          
          {/* Notifications Settings */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Bell className="w-5 h-5 text-fuchsia-400" />
              الإعلانات العامة
            </h3>
            <label className="flex items-center gap-2 cursor-pointer p-3 bg-white/5 rounded-xl border border-white/10 outline-none focus-within:border-fuchsia-500">
              <input 
                 type="checkbox" 
                 checked={devSettings.showAnnouncement} 
                 onChange={(e) => setDevSettings({...devSettings, showAnnouncement: e.target.checked})} 
                 className="w-5 h-5 rounded accent-fuchsia-500" 
              />
              <span className="text-slate-200 font-medium">تفعيل شريط الإعلانات أعلى الموقع</span>
            </label>
            <div className="space-y-2 relative">
              <label className="text-sm font-medium text-slate-400">نص الإعلان</label>
              <input 
                type="text" 
                value={devSettings.globalAnnouncement} 
                onChange={(e) => setDevSettings({...devSettings, globalAnnouncement: e.target.value})} 
                className="w-full bg-black/50 border border-fuchsia-500/30 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-fuchsia-400 focus:shadow-[0_0_10px_rgba(217,70,239,0.2)]" 
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" />
              إعدادات المطور السرية
            </h3>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-6">
                <div className="space-y-2 relative">
                  <label className="text-sm font-medium text-slate-400">
                    رابط صورة الملف الشخصي
                  </label>
                  <input 
                    type="url" 
                    value={devSettings.profileImageUrl || ''} 
                    onChange={(e) => setDevSettings({...devSettings, profileImageUrl: e.target.value})} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-400" 
                    dir="ltr" 
                  />
                </div>

                <div className="space-y-2 relative">
                  <label className="text-sm font-medium text-slate-400">
                    رابط منصة LinkHub
                  </label>
                  <input 
                    type="url" 
                    value={devSettings.linkHubUrl || ''} 
                    onChange={(e) => setDevSettings({...devSettings, linkHubUrl: e.target.value})} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-400" 
                    dir="ltr" 
                  />
                </div>

                <div className="space-y-2 relative">
                  <label className="text-sm font-medium text-slate-400">
                    رابط صفحة الدعم (Buy me a coffee)
                  </label>
                  <input 
                    type="url" 
                    value={devSettings.supportUrl || ''} 
                    onChange={(e) => setDevSettings({...devSettings, supportUrl: e.target.value})} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-400" 
                    dir="ltr" 
                  />
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-2 w-full md:w-auto shrink-0">
                <span className="text-sm font-medium text-slate-400">معاينة الصورة</span>
                <div className="w-32 h-32 md:w-32 md:h-32 shrink-0 rounded-full overflow-hidden border-2 border-fuchsia-500/30 p-1 shadow-[0_0_20px_rgba(217,70,239,0.3)] bg-black/50">
                  <img src={devSettings.profileImageUrl || "https://images.unsplash.com/photo-1618424181497-157f25b6ce5e?w=800&q=80&fit=crop"} alt="Preview" className="w-full h-full object-cover rounded-full" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1618424181497-157f25b6ce5e?w=800&q=80&fit=crop'; }} />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold">تطبيقاتك الحالية</h3>
              <button 
                onClick={handleCreate}
                className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white px-4 py-2 rounded-xl transition-all shadow-[0_0_15px_rgba(8,145,178,0.3)]"
              >
                <Plus className="w-5 h-5" />
                <span>إضافة تطبيق</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {apps.map(app => (
                <div key={app.id} className="bg-black/40 border border-white/5 rounded-xl p-4 flex items-center justify-between hover:border-cyan-500/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <img src={app.iconUrl} className="w-12 h-12 rounded-lg object-cover" alt="" />
                    <div>
                      <h4 className="font-bold text-slate-200">{app.name}</h4>
                      <span className="text-xs text-slate-400">{app.version}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleEdit(app.id)} className="px-3 py-1.5 bg-white/10 hover:bg-cyan-500/20 text-cyan-300 rounded-lg text-sm transition-colors">
                      تعديل
                    </button>
                    <button onClick={() => handleDelete(app.id)} className="px-3 py-1.5 bg-white/10 hover:bg-rose-500/20 text-rose-300 rounded-lg text-sm transition-colors">
                      حذف
                    </button>
                  </div>
                </div>
              ))}
              {apps.length === 0 && (
                <div className="col-span-full text-center py-12 text-slate-500">
                  لا توجد تطبيقات حاليا. أضف تطبيقك الأول!
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <EditForm app={editingApp!} onSave={handleSave} onCancel={() => setEditingId(null)} />
      )}
    </div>
  );
}

function EditForm({ app, onSave, onCancel }: { app: AppData, onSave: (a: AppData) => void, onCancel: () => void }) {
  const [formData, setFormData] = useState<AppData>({ ...app });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleArrayChange = (e: React.ChangeEvent<HTMLTextAreaElement>, field: 'gallery' | 'changelog') => {
    const arr = e.target.value.split('\n').filter(s => s.trim() !== '');
    setFormData({ ...formData, [field]: arr });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 border border-cyan-500/30 shadow-[0_0_30px_rgba(8,145,178,0.1)] space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <h3 className="text-2xl font-bold flex items-center gap-3">
          <Settings className="text-cyan-400" /> تعديل "{formData.name}"
        </h3>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer p-2 bg-fuchsia-950/30 rounded-lg border border-fuchsia-500/30">
            <input 
              type="checkbox" 
              checked={formData.hasNewUpdate} 
              onChange={(e) => setFormData({...formData, hasNewUpdate: e.target.checked})}
              className="w-4 h-4 rounded accent-fuchsia-500"
            />
            <span className="text-fuchsia-300 font-medium text-sm">تفعيل إشعار "تحديث جديد"</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">اسم التطبيق</label>
          <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500" />
        </div>
        
        <div className="space-y-2">
           <label className="text-sm font-medium text-slate-400">الإصدار (مثل v1.2.0)</label>
          <input required type="text" name="version" value={formData.version} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">حالة التطبيق</label>
          <select 
            name="status" 
            value={formData.status} 
            onChange={(e: any) => handleChange(e)} 
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 appearance-none cursor-pointer"
          >
            <option value="Live">يعمل (Live)</option>
            <option value="Beta">نسخة تجريبية (Beta)</option>
            <option value="Coming Soon">قريباً (Coming Soon)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">رابط أيقونة التطبيق</label>
          <input required type="url" name="iconUrl" value={formData.iconUrl} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500" dir="ltr" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">تاريخ التحديث</label>
          <input required type="date" name="updateDate" value={formData.updateDate} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 [&::-webkit-calendar-picker-indicator]:invert" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">نظام التشغيل المدعوم</label>
          <input required type="text" name="os" value={formData.os} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 px-4" />
        </div>

        <div className="space-y-2 relative">
          <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
            رابط تحميل الـ APK (خارجي/GitHub/مباشر)
            <UploadCloud className="w-4 h-4 text-cyan-500" />
          </label>
          <input required type="url" name="downloadUrl" value={formData.downloadUrl} onChange={handleChange} className="w-full bg-black/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)]" dir="ltr" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-400">الوصف الكامل</label>
        <textarea required name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 resize-y" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">الجديد في هذا الإصدار (سطر لكل ميزة)</label>
          <textarea 
            defaultValue={formData.changelog.join('\n')} 
            onChange={(e) => handleArrayChange(e, 'changelog')} 
            rows={5} 
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 resize-y" 
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">روابط لقطات الشاشة (سطر لكل رابط)</label>
          <textarea 
            defaultValue={formData.gallery.join('\n')} 
            onChange={(e) => handleArrayChange(e, 'gallery')} 
            rows={5} 
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 resize-y" 
            dir="ltr"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-6 border-t border-white/10">
        <button type="button" onClick={onCancel} className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-medium transition-colors">
          إلغاء المتابعة
        </button>
        <button type="submit" className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-fuchsia-600 hover:from-cyan-500 hover:to-fuchsia-500 text-white font-bold shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all transform hover:-translate-y-0.5">
          <Save className="w-5 h-5" />
          حفظ التغييرات
        </button>
      </div>
    </form>
  );
}

function LoginModal({ onClose, onLogin }: { onClose: () => void, onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      if (userCredential.user.uid !== 'Pi4RTIMvcScesVLG3IchsNKOdqz2') {
        await signOut(auth);
        setError('لا تملك صلاحية الدخول لهذه اللوحة.');
      } else {
        onLogin();
      }
    } catch (err: any) {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="glass-card neon-border rounded-3xl p-8 w-full max-w-md relative z-10 shadow-[0_0_50px_rgba(34,211,238,0.15)]"
      >
        <button onClick={onClose} className="absolute top-4 left-4 text-slate-400 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 p-[2px] shadow-[0_0_20px_rgba(34,211,238,0.3)] mb-4">
            <div className="w-full h-full bg-[#050508] rounded-[14px] flex items-center justify-center">
              <Settings className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">تسجيل دخول المطور</h2>
          <p className="text-slate-400 text-sm text-center">الرجاء إدخال بيانات الاعتماد للوصول إلى لوحة التحكم</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">البريد الإلكتروني</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all"
              dir="ltr"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">كلمة المرور</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all"
              dir="ltr"
              required
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="text-rose-400 text-sm font-medium text-center bg-rose-500/10 py-2 rounded-lg border border-rose-500/20"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            type="submit"
            disabled={isSubmitting}
            className={`w-full mt-8 py-3.5 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(8,145,178,0.4)] flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:from-cyan-500 hover:to-cyan-400'}`}
          >
            <span>{isSubmitting ? 'جاري الدخول...' : 'تسجيل الدخول'}</span>
            {!isSubmitting && <ChevronRight className="w-5 h-5 rotate-180" />}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

