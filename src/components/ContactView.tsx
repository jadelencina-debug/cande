/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, Shield, CheckCircle, Loader2 } from 'lucide-react';
import { Message } from '../types';

interface ContactViewProps {
  onSubmitMessage: (msg: Omit<Message, 'id' | 'createdAt'>) => void;
  onOpenLogin: () => void;
}

export default function ContactView({ onSubmitMessage, onOpenLogin }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Nuevo Proyecto',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);

    // Simulate sending network request
    setTimeout(() => {
      onSubmitMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      });
      setIsSending(false);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Nuevo Proyecto',
        message: ''
      });
      
      // Auto-dismiss success message
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6 bg-[#080808]">
      <section className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left Side: Content & Info */}
        <div className="flex-1 space-y-8 lg:sticky lg:top-28">
          <div className="space-y-4">
            <span className="font-sans text-xs font-bold text-[#D4AF37] uppercase tracking-[0.3em] bg-[#D4AF37]/10 px-3 py-1 border border-[#D4AF37]/20">
              CONTACTO
            </span>
            <h1 className="font-headline text-4xl md:text-5xl font-light text-white leading-tight">
              Transformando conceptos en <span className="italic text-[#D4AF37] font-light">código impecable</span>.
            </h1>
            <p className="text-base text-white/60 leading-relaxed max-w-lg font-light">
              ¿Tienes un proyecto exclusivo en mente o simplemente quieres saludar? Completa el formulario y responderé a la brevedad.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 border border-white/10 text-[#D4AF37] rounded-none">
                <Mail className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="font-sans text-[10px] font-bold text-white/40 tracking-[0.25em] uppercase">EMAIL</p>
                <p className="text-base font-semibold text-white">hola@candelacastro.dev</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 border border-white/10 text-[#D4AF37] rounded-none">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="font-sans text-[10px] font-bold text-white/40 tracking-[0.25em] uppercase">UBICACIÓN</p>
                <p className="text-base font-semibold text-white">Madrid, España</p>
              </div>
            </div>
          </div>

          {/* Subtle Admin Link */}
          <div className="pt-8">
            <button
              onClick={onOpenLogin}
              className="text-white/40 hover:text-[#D4AF37] transition-all duration-300 text-xs font-bold font-sans flex items-center gap-1.5 group cursor-pointer border-none bg-transparent"
            >
              <Shield className="w-4 h-4 text-[#D4AF37] opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" />
              <span className="tracking-widest uppercase text-[10px]">ACCESO ADMIN (SUPABASE AUTH)</span>
            </button>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="flex-1 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-none shadow-2xl border border-white/5 p-8 md:p-10 bg-[#0B0B0B]"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] block" htmlFor="name">
                    Nombre Completo
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Tu nombre"
                    className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all text-sm placeholder-white/20"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] block" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ejemplo@email.com"
                    className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all text-sm placeholder-white/20"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] block" htmlFor="subject">
                  Asunto
                </label>
                <div className="relative">
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all text-sm cursor-pointer appearance-none"
                  >
                    <option className="bg-[#131313]" value="Nuevo Proyecto">Nuevo Proyecto</option>
                    <option className="bg-[#131313]" value="Consulta Técnica">Consulta Técnica</option>
                    <option className="bg-[#131313]" value="Colaboración">Colaboración</option>
                    <option className="bg-[#131313]" value="Otros">Otros</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#D4AF37]">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] block" htmlFor="message">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Escribe aquí tu mensaje..."
                  className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all text-sm resize-none placeholder-white/20"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-[#D4AF37] hover:bg-[#E5C158] text-black font-bold uppercase tracking-[0.25em] text-[10px] py-4 rounded-none transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <span>Enviar Mensaje</span>
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                  </>
                )}
              </button>

              {/* Success Notification */}
              {success && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-none bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 text-xs flex items-center gap-3"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>¡Mensaje enviado con éxito! Te contactaré muy pronto.</span>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
