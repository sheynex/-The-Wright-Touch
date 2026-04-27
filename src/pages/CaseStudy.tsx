/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useParams, Link } from 'react-router-dom';
import { SectionHeader } from '../components/SectionHeader';
import { PageTransition } from '../components/PageTransition';
import { PROJECTS } from '../constants';
import { ChevronLeft, ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

export default function CaseStudy() {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) {
    return (
      <div className="py-40 text-center">
        <h2 className="text-2xl font-light text-zinc-400">Project not found.</h2>
        <Link to="/work" className="mt-8 inline-block text-black font-bold uppercase tracking-widest text-xs underline underline-offset-8">Back to Work</Link>
      </div>
    );
  }

  return (
    <PageTransition>
      {/* Hero Image */}
      <section className="relative h-[70vh] w-full overflow-hidden px-6 md:px-12 pt-24 pb-12">
        <div className="relative w-full h-full overflow-hidden rounded-[3rem] shadow-2xl">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-6 md:inset-x-12 bottom-12">
            <Link to="/work" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8 group">
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Back to Portfolio</span>
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-400 mb-4 block">{project.category}</span>
              <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tight leading-none">{project.title}</h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            {/* Sidebar Stats */}
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6 flex items-center gap-4">
                  Client <div className="h-px w-8 bg-zinc-200"></div>
                </h4>
                <p className="text-2xl font-light">{project.client}</p>
              </div>
              <div className="h-px bg-zinc-100" />
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6 flex items-center gap-4">
                  Sector <div className="h-px w-8 bg-zinc-200"></div>
                </h4>
                <p className="text-2xl font-light">{project.category}</p>
              </div>
              <div className="h-px bg-zinc-100" />
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6 flex items-center gap-4">
                  Impact <div className="h-px w-8 bg-zinc-200"></div>
                </h4>
                <ul className="space-y-6">
                  {project.results?.map((r, i) => (
                    <li key={i} className="flex gap-4 items-start text-zinc-600 font-light">
                      <div className="mt-2 w-1.5 h-1.5 bg-black rounded-full shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Main Story */}
            <div className="lg:col-span-2 space-y-24">
              <div>
                <SectionHeader 
                  subtitle="Context"
                  title="Project Objective"
                />
                <p className="text-2xl text-zinc-600 font-light leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-6">The Challenge</h3>
                  <p className="text-zinc-500 font-light leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-6">Our Perspective</h3>
                  <p className="text-zinc-500 font-light leading-relaxed">
                    We approached this with a focus on structural scalability, ensuring that the visual language matched the professional rigor of the industry while pushing boundaries in accessibility.
                  </p>
                </div>
              </div>

              <div className="p-12 md:p-20 bg-slate-50 border border-slate-100 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-bl-full -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-110"></div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-blue-600 mb-10 relative z-10">The Architectural Solution</h3>
                <p className="text-2xl text-slate-900 font-bold leading-relaxed relative z-10 max-w-2xl tracking-tight">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="pb-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="aspect-[4/3] bg-slate-50 flex items-center justify-center border border-slate-100 overflow-hidden rounded-3xl"
            >
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80" alt="Process 1" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="aspect-[4/3] bg-slate-50 flex items-center justify-center border border-slate-100 overflow-hidden rounded-3xl"
            >
              <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80" alt="Process 2" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="py-32 border-t border-zinc-100 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center group cursor-pointer">
          <div className="text-left mb-8 md:mb-0">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-6">Explore More</span>
            <h3 className="text-4xl md:text-6xl font-light group-hover:translate-x-8 transition-transform duration-1000 tracking-tight">Next Case Study</h3>
          </div>
          <div className="p-10 border border-zinc-200 group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-700 rounded-full">
            <ArrowRight className="w-12 h-12" />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
