/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, Key, Check, Loader2 } from 'lucide-react';
import { supabase } from '../supabaseClient';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [email, setEmail] = useState('admin@candelacastro.dev');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!email || !password) {
      setErrorMsg('Por favor completa todos los campos.');
      return;
    }

    setIsLoading(true);

    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setIsLoading(false);
        setErrorMsg('Error de autenticación: ' + error.message);
      } else {
        setIsSuccess(true);
        setIsLoading(false);
        setTimeout(() => {
          onLoginSuccess();
          onClose();
          setIsSuccess(false);
        }, 1000);
      }
    } else {
      // Fallback para entorno de prueba sin credenciales
      setTimeout(() => {
        if (email === 'admin@candelacastro.dev' && password === 'admin123') {
          setIsSuccess(true);
          setIsLoading(false);
          setTimeout(() => {
            onLoginSuccess();
            onClose();
            setIsSuccess(false);
          }, 1000);
        } else {
          setIsLoading(false);
          setErrorMsg('Email o contraseña incorrectos. Usa admin@candelacastro.dev / admin123');
        }
      }, 1500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#080808]/85 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-[#0B0B0B] rounded-none shadow-2xl border border-white/10 w-full max-w-md overflow-hidden z-10"
          >
            {/* Header / Logo */}
            <div className="p-8 pb-4">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-none bg-white/5 border border-white/10 flex items-center justify-center">
                    <img 
                      alt="Supabase Logo" 
                      className="w-4 h-4 object-contain filter grayscale brightness-125" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxyTWyeoXwprF1T87wujxOqliDmwji39vMHJf_mRkhPL3Sq1vhmeWT34M_hBIjl_8qWs7B_ISN64x5P997KK_-SVE9wYHXWhfI9-xHCBCUNLn7WBH1wfWVGDCwclL9NV4l7YLZ0GarXM3z5xG10YjSSAwZ6uNMHoy2qeqkfHuhwvqdEZRNSOe_Y_DZZnvpA5qJDJJdp4sGg_1Za187VtNK8oa99t1D27qZpgW18I6pWNNarwyAzdvsw7IH0-qaAjInWzN1Bk4cnFMU"
                    />
                  </div>
                  <span className="font-headline text-lg font-light text-white tracking-widest uppercase">Supabase Auth</span>
                </div>
                
                <button 
                  onClick={onClose}
                  className="p-1 hover:bg-white/10 rounded-none text-white/50 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-headline text-2xl font-light text-white mb-1">
                Panel Administrativo
              </h3>
              <p className="text-xs text-white/50 leading-relaxed font-light">
                Identifícate para gestionar tus proyectos, competencias y mensajes del inbox.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="px-8 pb-8 space-y-4">
              {/* Error Alert */}
              {errorMsg && (
                <div className="p-3 bg-rose-950/40 text-rose-400 text-xs font-medium rounded-none flex items-start gap-2.5 border border-rose-500/20">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-white/50 tracking-[0.25em] uppercase block">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@candelacastro.dev"
                  className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 text-sm font-medium"
                />
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-white/50 tracking-[0.25em] uppercase block">
                  Contraseña
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 text-sm font-medium"
                />
              </div>

              {/* Tips for ease of testing */}
              <div className="bg-[#131313] p-3 border border-white/5 rounded-none">
                <p className="text-[10px] text-white/50 flex items-center gap-1.5 font-light leading-relaxed">
                  <Key className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>Credenciales de prueba precargadas para tu conveniencia.</span>
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full bg-[#D4AF37] hover:bg-[#E5C158] text-black font-bold uppercase tracking-[0.25em] text-[10px] py-4 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-85"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Autenticando...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span>¡Acceso Permitido!</span>
                  </>
                ) : (
                  <span>Iniciar Sesión</span>
                )}
              </button>
            </form>

            <div className="bg-[#080808] py-4 border-t border-white/5 text-center">
              <p className="font-sans text-[9px] font-bold text-white/30 tracking-[0.25em] uppercase">
                Seguridad autorizada por Supabase Auth
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
