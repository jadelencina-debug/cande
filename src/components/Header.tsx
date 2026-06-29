/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ViewType } from '../types';
import { Menu, LogIn, LogOut, Terminal } from 'lucide-react';

interface HeaderProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  onOpenLogin: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({
  currentView,
  setView,
  isLoggedIn,
  onLogout,
  onOpenLogin,
  onScrollToSection,
}: HeaderProps) {
  
  const handleNavClick = (view: ViewType, sectionId?: string) => {
    setView(view);
    if (sectionId) {
      setTimeout(() => {
        onScrollToSection(sectionId);
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#080808]/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20 transition-all duration-300">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => handleNavClick('home')} 
            className="p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer md:hidden"
            id="mobile-menu-trigger"
          >
            <Menu className="w-6 h-6 text-[#D4AF37]" />
          </button>
          
          <button 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2 font-headline text-xl md:text-2xl font-bold text-white tracking-[0.15em] hover:text-[#D4AF37] transition-all cursor-pointer bg-transparent border-none text-left"
          >
            <Terminal className="w-5 h-5 hidden md:inline-block text-[#D4AF37]" />
            <span>CANDELA CASTRO</span>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          {currentView === 'home' && (
            <>
              <button
                onClick={() => handleNavClick('home')}
                className="text-[#D4AF37] font-semibold border-b-2 border-[#D4AF37] pb-1 cursor-pointer font-serif tracking-wider text-sm"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('home', 'about')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Sobre mí
              </button>
              <button
                onClick={() => handleNavClick('home', 'experience')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Experiencia
              </button>
              <button
                onClick={() => handleNavClick('projects')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Proyectos
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Contacto
              </button>
            </>
          )}

          {currentView === 'projects' && (
            <>
              <button
                onClick={() => handleNavClick('home')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Inicio
              </button>
              <button
                onClick={() => handleNavClick('projects')}
                className="text-[#D4AF37] font-semibold border-b-2 border-[#D4AF37] pb-1 cursor-pointer font-serif tracking-wider text-sm"
              >
                Mis Proyectos
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Contacto
              </button>
            </>
          )}

          {currentView === 'contact' && (
            <>
              <button
                onClick={() => handleNavClick('home')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Inicio
              </button>
              <button
                onClick={() => handleNavClick('projects')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Proyectos
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="text-[#D4AF37] font-semibold border-b-2 border-[#D4AF37] pb-1 cursor-pointer font-serif tracking-wider text-sm"
              >
                Contacto
              </button>
            </>
          )}

          {currentView === 'admin' && (
            <>
              <button
                onClick={() => handleNavClick('home')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Ver Portafolio
              </button>
              <button
                onClick={() => handleNavClick('projects')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer font-sans text-sm tracking-wider"
              >
                Proyectos Públicos
              </button>
              <button
                onClick={() => handleNavClick('admin')}
                className="text-[#D4AF37] font-semibold border-b-2 border-[#D4AF37] pb-1 cursor-pointer font-serif tracking-wider text-sm"
              >
                Panel Admin
              </button>
            </>
          )}

          {/* Auth Action */}
          {isLoggedIn ? (
            <button
              onClick={onLogout}
              className="ml-4 px-5 py-2 bg-[#1A1A1A] hover:bg-[#2A2A2A] text-[#D4AF37] border border-[#D4AF37]/30 rounded-none tracking-widest uppercase font-bold transition-all flex items-center gap-2 cursor-pointer text-xs"
              id="header-logout-btn"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar Sesión</span>
            </button>
          ) : (
            <button
              onClick={onOpenLogin}
              className="ml-4 px-6 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-black rounded-none tracking-widest uppercase font-bold transition-all flex items-center gap-2 cursor-pointer hover:shadow-lg hover:shadow-[#D4AF37]/10 active:scale-95 text-xs"
              id="header-login-btn"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login</span>
            </button>
          )}
        </nav>

        {/* Mobile quick actions */}
        <div className="flex md:hidden items-center gap-2">
          {isLoggedIn ? (
            <button 
              onClick={() => handleNavClick('admin')}
              className="px-4 py-1.5 bg-[#1A1A1A] text-[#D4AF37] border border-[#D4AF37]/20 text-[10px] tracking-widest uppercase font-bold rounded-none cursor-pointer"
            >
              Admin Panel
            </button>
          ) : (
            <button 
              onClick={onOpenLogin}
              className="px-4 py-1.5 bg-[#D4AF37] text-black text-[10px] tracking-widest uppercase font-bold rounded-none cursor-pointer hover:bg-[#E5C158]"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
