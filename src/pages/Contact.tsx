/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SectionHeader } from '../components/SectionHeader';
import { PageTransition } from '../components/PageTransition';
import { Mail, Phone, MapPin, Send, Globe, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, FormEvent } from 'react';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('sent'), 1500);
  };

  return (
    <PageTransition>
      <section className="pt-40 pb-24 px-6 md:px-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            subtitle="Connect"
            title="Initiate Your Transformation"
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Contact Info Sidebar */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-4 lg:sticky lg:top-32 h-fit space-y-16"
            >
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-600 mb-8">Strategic Inquiries</h3>
                <p className="text-xl text-zinc-500 font-light leading-relaxed">
                  Whether you have a specific project in mind or simply want to inquire about our ecosystem of services, our senior partners are ready to engage.
                </p>
              </div>

              <div className="space-y-10">
                {[
                  { icon: Mail, label: 'Electronic Inquiry', value: 'hello@thewrighttouch.com', href: 'mailto:hello@thewrighttouch.com' },
                  { icon: Phone, label: 'Primary Line', value: '(713) 664 7582', href: 'tel:+17136647582' },
                  { icon: MapPin, label: 'Global Headquarters', value: 'Houston, Texas', href: '#' },
                  { icon: Globe, label: 'Office Hours', value: 'Mon-Fri: 8:30am - 6:00pm', href: '#' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 group cursor-default">
                    <div className="w-10 h-10 bg-zinc-50 rounded-full flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">{item.label}</h4>
                      {item.href !== '#' ? (
                        <a href={item.href} className="text-sm font-medium text-slate-800 hover:text-blue-600 transition-colors">{item.value}</a>
                      ) : (
                        <span className="text-sm font-medium text-slate-800">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative Element */}
              <div className="hidden lg:block pt-16">
                <div className="w-px h-24 bg-gradient-to-b from-blue-600 to-transparent"></div>
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-300 mt-8 vertical-text transform rotate-180" style={{ writingMode: 'vertical-rl' }}>
                  EST. 1994
                </div>
              </div>
            </motion.div>

            {/* Modern Contact Form */}
            <div className="lg:col-span-8">
              <div className="relative bg-white border border-zinc-100 rounded-[2.5rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 overflow-hidden">
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-bl-full -mr-32 -mt-32"></div>
                
                {formStatus === 'sent' ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-20 flex flex-col items-center justify-center text-center"
                  >
                    <div className="w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center mb-10 shadow-xl shadow-blue-200">
                      <Send className="w-10 h-10" />
                    </div>
                    <h3 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Transmission Secured</h3>
                    <p className="text-lg text-zinc-500 font-light mb-12 max-w-md">Our orchestration team has received your signal. Expect a briefing within 24 business hours.</p>
                    <button 
                      onClick={() => setFormStatus('idle')}
                      className="px-10 py-5 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-200"
                    >
                      New Transmission
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="relative z-10 space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="relative group">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-2 group-focus-within:text-blue-600 transition-colors">Nominal / Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="Your identifier"
                          className="w-full bg-transparent border-b-2 border-zinc-100 py-4 focus:outline-none focus:border-blue-600 transition-all duration-500 font-light text-lg placeholder:text-zinc-300"
                        />
                      </div>
                      <div className="relative group">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-2 group-focus-within:text-blue-600 transition-colors">Direct / Email Address</label>
                        <input 
                          required
                          type="email" 
                          placeholder="client@domain.com"
                          className="w-full bg-transparent border-b-2 border-zinc-100 py-4 focus:outline-none focus:border-blue-600 transition-all duration-500 font-light text-lg placeholder:text-zinc-300"
                        />
                      </div>
                    </div>

                    <div className="relative group">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-2 group-focus-within:text-blue-600 transition-colors">Objective / Inquiry Type</label>
                      <div className="relative">
                        <select className="w-full bg-transparent border-b-2 border-zinc-100 py-4 focus:outline-none focus:border-blue-600 transition-all duration-500 font-light text-lg appearance-none cursor-pointer">
                          <option>Experience Strategy</option>
                          <option>Creative Orchestration</option>
                          <option>Technical Architecture</option>
                          <option>Production Logistics</option>
                          <option>Other / Advisory</option>
                        </select>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                          <Plus className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    <div className="relative group">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-2 group-focus-within:text-blue-600 transition-colors">The Brief / Objectives</label>
                      <textarea 
                        required
                        placeholder="Detail your requirements..."
                        rows={5}
                        className="w-full bg-transparent border-b-2 border-zinc-100 py-4 focus:outline-none focus:border-blue-600 transition-all duration-500 font-light text-lg resize-none placeholder:text-zinc-300"
                      ></textarea>
                    </div>

                    <div className="pt-6">
                      <button 
                        disabled={formStatus === 'sending'}
                        type="submit"
                        className="group relative w-full overflow-hidden rounded-2xl bg-blue-600 text-white p-6 font-bold uppercase tracking-[0.3em] text-[10px] shadow-xl shadow-blue-100 hover:shadow-blue-200 transition-all disabled:opacity-50"
                      >
                        <div className="relative z-10 flex items-center justify-center gap-4">
                          {formStatus === 'sending' ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          ) : (
                            <>
                              Submit Inquiry
                              <Send className="w-3 h-3 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </>
                          )}
                        </div>
                        <div className="absolute inset-0 bg-slate-900 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Security/Trust Note */}
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-center text-[10px] font-bold text-zinc-300 uppercase tracking-widest"
              >
                Encrypted Signal Presence • Global Availability • Zero Friction
              </motion.p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
