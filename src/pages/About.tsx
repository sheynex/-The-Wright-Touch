/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { PageTransition } from '../components/PageTransition';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PHILOSOPHY_ITEMS = [
  {
    id: 'core-intent',
    title: 'The Core Intent',
    content: 'At its core, The Wright Touch exists to make the complex effortless—and to bring visionary ideas to life with precision, elegance, and scale.'
  },
  {
    id: 'beyond-production',
    title: 'Beyond Production',
    content: 'We do not simply produce events. We compose experiences. Every element is deliberate; every touchpoint is considered.'
  },
  {
    id: 'effortless-execution',
    title: 'Effortless Execution',
    content: 'Designed to feel elevated and unforgettable, removing friction from the most complex logistical puzzles.'
  },
  {
    id: 'deliberate-design',
    title: 'Deliberate Design',
    content: 'Ensuring that every experience is managed with an uncompromising attention to detail and creative excellence.'
  }
];

export default function About() {
  const [activePhilosophy, setActivePhilosophy] = useState<string | null>('core-intent');

  return (
    <PageTransition>
      {/* Hero: About Intro */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            subtitle="About"
            title="Architects of Experience"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="text-xl text-zinc-600 font-light leading-relaxed">
              <p className="mb-8">
                The Wright Touch is a Houston-based experiential studio built on more than three decades of creating moments that move people. We are not simply event producers — we are architects of experience, shaping environments where vision, story, and human connection converge.
              </p>
              <p className="mb-8">
                Our work lives comfortably at both extremes of scale. We have led landmark, multi-city productions such as Coca-Cola’s Olympic Torch Run and the ceremonial arrival of the Olympic Torch into Salt Lake City — projects defined by intricate logistics, strategic orchestration, and absolute precision.
              </p>
              <p>
                For over 30 years, brands, institutions, and communities have trusted us to translate bold ideas into living, breathing experiences. Every engagement is guided by a singular belief: when every detail is intentional, an event becomes unforgettable.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-slate-100 rounded-[3rem] overflow-hidden">
                <img 
                  src="/assets/images/Architects-of-Experience.webp" 
                  alt="Experiential Event"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 p-8 bg-blue-600 text-white rounded-3xl shadow-xl max-w-xs">
                <div className="text-4xl font-bold mb-2">30+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-blue-200">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Origin */}
      <section className="py-24 px-6 md:px-12 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-2xl md:text-3xl font-light mb-8 text-slate-900">Our Origin</h2>
              <div className="space-y-6 text-zinc-600 font-light leading-relaxed">
                <p>
                  The Wright Touch was born from a simple but powerful realization: the most valuable minds in the room were spending their time managing logistics instead of shaping ideas.
                </p>
                <p>
                  Founder Jamie Wright saw this firsthand while leading marketing initiatives inside a major financial institution. Each project required juggling eight to ten different agencies, vendors, and specialists — a fragmented model that slowed momentum, diluted vision, and pulled senior leaders away from what mattered most: strategy, storytelling, and growth.
                </p>
                <p className="font-medium text-slate-900 italic">
                  So she built a better way.
                </p>
                <p>
                  The Wright Touch was created as a fully integrated experiential studio, uniting strategy, creative direction, and production under one roof. From day one, we have designed every engagement as a seamless journey — from first spark to final applause.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex flex-col gap-6">
              <div className="relative group">
                <div className="aspect-[4/5] bg-slate-100 rounded-[3rem] overflow-hidden shadow-2xl relative">
                  <img 
                    src="/assets/images/Jamie-Wright.png" 
                    alt="Jamie Wright"
                    className="w-full h-full object-cover scale-105 group-hover:scale-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 transition-all duration-500"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 p-8 bg-white rounded-3xl shadow-2xl border border-zinc-100">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-blue-600 mb-2">The Founder</div>
                  <div className="text-2xl font-light text-slate-900 tracking-tight">Jamie Wright</div>
                </div>
              </div>
              <div className="mt-12 p-10 bg-white rounded-[2rem] border border-zinc-100 shadow-sm relative">
                <div className="absolute -top-4 left-10 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-serif text-xl">"</div>
                <blockquote className="text-xl font-light italic text-slate-800 leading-relaxed">
                  We designed every engagement as a seamless journey — with one accountable partner, one cohesive vision, and an uncompromising standard of execution.
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Advantage */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            centered
            subtitle="The Advantage"
            title="Complexity into Clarity"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Global Sourcing Power', 
                desc: 'Leveraging thousands of manufacturing and vendor relationships worldwide to deliver exceptional quality.' 
              },
              { 
                title: 'Optimized Budgets', 
                desc: 'Buying power that ensures clients never pay more than retail for activation elements.' 
              },
              { 
                title: 'Reduced Friction', 
                desc: 'A single accountable partner eliminating redundancy and protecting your investment at every stage.' 
              }
            ].map((advantage, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 bg-slate-900 text-white rounded-[2rem]"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-xl mb-6 flex items-center justify-center font-bold text-xl">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-medium mb-4">{advantage.title}</h3>
                <p className="text-slate-400 font-light leading-relaxed text-sm">{advantage.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <p className="text-zinc-500 max-w-2xl mx-auto font-light italic">
              "The result: faster go-to-market, tighter cost control, and experiences that perform as powerfully as they inspire."
            </p>
          </div>
        </div>
      </section>

      {/* Our Philosophy: Accordion Style */}
      <section className="py-32 px-6 md:px-12 bg-white overflow-hidden border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-5">
              <div className="sticky top-32">
                <SectionHeader 
                  subtitle="The Philosophy"
                  title={<>Composable <br /> Moments</>}
                />
                <p className="text-xl text-zinc-500 font-light leading-relaxed mt-8">
                  At its core, The Wright Touch exists to make the complex effortless—and to bring visionary ideas to life with precision, elegance, and scale.
                </p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mt-12 p-8 bg-slate-50 rounded-3xl border border-zinc-100"
                >
                  <p className="text-lg font-light italic text-slate-800">
                    "Every experience is designed to feel effortless, elevated, and unforgettable."
                  </p>
                </motion.div>
              </div>
            </div>
            
            <div className="lg:col-span-7">
              <div className="space-y-4">
                {PHILOSOPHY_ITEMS.map((item) => (
                  <div 
                    key={item.id}
                    className={`group transition-all duration-500 rounded-[2rem] overflow-hidden border ${
                      activePhilosophy === item.id 
                        ? 'bg-slate-900 border-slate-900 shadow-2xl shadow-slate-200' 
                        : 'bg-white border-zinc-100 hover:border-zinc-300'
                    }`}
                  >
                    <button
                      onClick={() => setActivePhilosophy(activePhilosophy === item.id ? null : item.id)}
                      className="w-full px-8 py-8 flex items-center justify-between text-left focus:outline-none"
                    >
                      <span className={`text-xl md:text-2xl font-light tracking-tight transition-colors duration-500 ${
                        activePhilosophy === item.id ? 'text-white' : 'text-slate-900'
                      }`}>
                        {item.title}
                      </span>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                        activePhilosophy === item.id ? 'bg-blue-600 rotate-0' : 'bg-slate-50 rotate-90'
                      }`}>
                        {activePhilosophy === item.id ? (
                          <Minus size={20} className="text-white" />
                        ) : (
                          <Plus size={20} className="text-slate-400 group-hover:text-slate-600" />
                        )}
                      </div>
                    </button>
                    
                    <AnimatePresence mode="wait">
                      {activePhilosophy === item.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
                        >
                          <div className="px-8 pb-10">
                            <p className="text-lg text-slate-400 font-light leading-relaxed max-w-xl">
                              {item.content}
                            </p>
                            <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-4">
                              <div className="h-px w-8 bg-blue-600"></div>
                              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                                Intentional Excellence
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-32 px-6 md:px-12 bg-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="text-[10px] font-bold uppercase tracking-[0.4em] mb-12 opacity-80">Brand Manifesto</div>
          <h2 className="text-2xl md:text-4xl font-light leading-tight mb-12">
            We believe experiences shape how people remember, connect, and move forward.
          </h2>
          <div className="text-xl md:text-2xl font-light opacity-90 leading-relaxed italic">
            "This is not just what we do. It’s how we think. It’s how we build. It’s The Wright Touch."
          </div>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '100px' }}
            viewport={{ once: true }}
            className="h-px bg-white/40 mx-auto mt-16"
          ></motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
