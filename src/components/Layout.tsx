import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Compass, Target, Menu, X, Shield, Map, GitCompare, BookA, Zap, Sun, Moon, User, Search, LogOut, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../context/AuthContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isLightMode, setIsLightMode] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const location = useLocation();
  const { user, signInWithGoogle, logout } = useAuth();

  React.useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [isLightMode]);

  const navGroups = [
    {
      label: 'Core',
      items: [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Profiles', path: '/profiles', icon: User },
        { name: 'Encyclopedia', path: '/encyclopedia', icon: BookOpen },
        { name: 'Compare', path: '/compare', icon: GitCompare },
      ]
    },
    {
      label: 'Tools',
      items: [
        { name: 'Calibration', path: '/calibration', icon: Target },
        { name: 'Advisor', path: '/advisor', icon: Shield },
        { name: 'Field Guide', path: '/field-guide', icon: Map },
      ]
    },
    {
      label: 'Reference',
      items: [
        { name: 'Guide', path: '/guide', icon: Compass },
        { name: 'Glossary', path: '/glossary', icon: BookA },
        { name: 'Quick Ref', path: '/quick-reference', icon: Zap },
      ]
    }
  ];

  const allNavItems = navGroups.flatMap(group => group.items);

  return (
    <div className="min-h-screen bg-mystic-950 text-slate-300 selection:bg-accent-primary/30 selection:text-accent-primary relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-secondary/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-mystic-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shadow-lg shadow-accent-primary/20 group-hover:scale-110 transition-transform glow-accent">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight text-gradient">EPIMETHEUS</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-accent-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Search system..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm w-48 focus:outline-none focus:border-accent-primary/50 focus:w-64 transition-all"
                />
              </div>
              <div className="flex items-baseline space-x-1">
                {allNavItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={cn(
                      "px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative group",
                      location.pathname === item.path
                        ? "text-accent-primary bg-accent-primary/5"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {item.name}
                    {location.pathname === item.path && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent-primary rounded-full"
                      />
                    )}
                  </Link>
                ))}
              </div>
              
              <div className="h-6 w-px bg-white/10 mx-2" />

              <button
                onClick={() => setIsLightMode(!isLightMode)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors no-invert"
                title="Toggle Theme"
              >
                {isLightMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>

              {user ? (
                <div className="flex items-center gap-3 pl-2">
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-white leading-none">{user.displayName}</span>
                    <button 
                      onClick={logout}
                      className="text-[10px] text-slate-500 hover:text-red-400 transition-colors uppercase tracking-widest font-bold"
                    >
                      Logout
                    </button>
                  </div>
                  <img 
                    src={user.photoURL || undefined} 
                    alt={user.displayName || 'User'} 
                    className="w-8 h-8 rounded-full border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <button
                  onClick={signInWithGoogle}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl accent-gradient text-white text-sm font-bold shadow-lg shadow-accent-primary/20 hover:scale-105 active:scale-95 transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => setIsLightMode(!isLightMode)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors no-invert"
              >
                {isLightMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-mystic-900 border-b border-white/5 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-6">
                {user && (
                  <div className="flex items-center gap-4 px-4 py-4 bg-white/5 rounded-2xl border border-white/10">
                    <img 
                      src={user.photoURL || undefined} 
                      alt={user.displayName || 'User'} 
                      className="w-10 h-10 rounded-full border border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-bold text-white">{user.displayName}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </div>
                    <button 
                      onClick={logout}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>
                )}
                
                {!user && (
                  <button
                    onClick={() => {
                      signInWithGoogle();
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-4 rounded-2xl accent-gradient text-white font-bold shadow-lg shadow-accent-primary/20"
                  >
                    <LogIn className="w-5 h-5" />
                    Sign In with Google
                  </button>
                )}

                {navGroups.map((group) => (
                  <div key={group.label} className="space-y-2">
                    <h3 className="px-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest">{group.label}</h3>
                    <div className="space-y-1">
                      {group.items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={() => setIsMenuOpen(false)}
                          className={cn(
                            "flex items-center gap-4 px-4 py-3 rounded-2xl text-base font-medium transition-all",
                            location.pathname === item.path
                              ? "text-accent-primary bg-accent-primary/10"
                              : "text-slate-400 hover:text-white hover:bg-white/5"
                          )}
                        >
                          <item.icon className="w-5 h-5" />
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="pt-16 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-mystic-950 border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center glow-accent">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight text-gradient">EPIMETHEUS</span>
              </div>
              <p className="text-slate-500 text-sm max-w-md">
                The ultimate system for understanding female psychology and personality dynamics. 
                Based on the research of Vin DiCarlo & Brian Burke.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                {allNavItems.map(item => (
                  <Link key={item.name} to={item.path} className="text-xs text-slate-600 hover:text-accent-primary transition-colors">
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="text-right space-y-2">
              <p className="text-slate-400 text-sm font-medium">
                © 2026 Yame Coaching.
              </p>
              <p className="text-slate-600 text-xs">
                Crafted for mastery and understanding.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
