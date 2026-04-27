/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Box, ShieldCheck, Target, Terminal, ChevronLeft, ChevronRight } from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { ServiceCard } from '../components/ServiceCard';
import { ProjectCard } from '../components/ProjectCard';
import { Button } from '../components/Button';
import { PageTransition } from '../components/PageTransition';
import { SERVICES, PROJECTS, TESTIMONIALS } from '../constants';

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginateTestimonial = (newDirection: number) => {
    setDirection(newDirection);
    const nextIdx = (currentTestimonial + newDirection + TESTIMONIALS.length) % TESTIMONIALS.length;
    setCurrentTestimonial(nextIdx);
  };

  const current = TESTIMONIALS[currentTestimonial];

  return (
    <PageTransition>
      {/* Hero: Slider */}
      <HeroSlider />

      {/* Intro Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeader 
              subtitle="Our Philosophy"
              title="Uncompromising precision. Exceptional experiences."
            />
            <p className="text-xl text-zinc-600 font-light leading-relaxed mb-8">
              At The Wright Touch, our services are designed to remove friction, elevate execution, and deliver experiences that feel effortless—no matter the scale. By uniting strategy, creative, and production under one roof, we provide a fully orchestrated approach that allows visionary ideas to move seamlessly from concept to reality.
            </p>
            <Button to="/about" variant="outline" className="group">
              Our Journey
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <img 
              src="/assets/images/Uncompromising-precision.jpg" 
              alt="Professional Office"
              className="w-full shadow-2xl rounded-3xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-black p-10 hidden md:block rounded-2xl">
              <span className="text-5xl font-black text-white leading-none">30+</span>
              <p className="text-zinc-400 text-xs uppercase tracking-widest mt-2 font-bold">Years of<br/>Experience</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

      {/* How We Help Section */}
      <section className="py-32 px-6 md:px-12 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            subtitle="How We Help"
            title="Strategic Support Across the Experience Lifecycle"
          />
          <p className="mt-8 text-xl text-zinc-600 font-light leading-relaxed max-w-3xl mb-12">
            From initial conceptualization to final execution, we provide the technical expertise and creative vision 
            necessary to navigate the complexities of modern event production. Our end-to-end approach ensures your 
            vision is translated into a powerful, flawless reality.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Strategy + Creative',
                desc: 'Turn brand ambition into a cohesive experience plan through high-level conceptual thinking and creative direction.',
                icon: Target
              },
              {
                title: 'Production + Logistics',
                desc: 'Manage the build, source world-class global vendors, and oversee every detail of quality, safety, and delivery.',
                icon: Box
              },
              {
                title: 'Execution + Measurement',
                desc: 'Execute flawlessly on site and measure impact with data-driven insights to optimize future programs.',
                icon: ShieldCheck
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group relative p-10 rounded-[2.5rem] bg-white border border-zinc-100 hover:border-blue-600/20 shadow-sm hover:shadow-2xl hover:shadow-blue-600/5 transition-all duration-500 overflow-hidden"
              >
                {/* Background Decor */}
                <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 scale-50 group-hover:scale-100" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 transition-colors duration-500">
                    <item.icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-500" />
                  </div>
                  
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-4 opacity-50">
                    PHASE 0{idx + 1}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight group-hover:text-blue-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-zinc-500 font-light leading-relaxed">
                    {item.desc}
                  </p>
                  
                  <div className="mt-8 pt-8 border-t border-zinc-50 flex items-center text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-blue-600 transition-colors">
                    Learn More
                    <ArrowRight className="ml-2 w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            centered
            subtitle="Expertise"
            title="Core Capabilities"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/services" variant="secondary" className="px-8">Read more</Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 bg-zinc-50 border-y border-zinc-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
          <SectionHeader 
            subtitle="The Visuals"
            title="Moments of Excellence"
            centered
          />
        </div>
        
        <div className="relative group/gallery">
          <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused] py-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-6">
                {[
                  { src: "/assets/images/AllStar.jpg", title: "All-Star Celebration" },
                  { src: "/assets/images/coca-cola-stage-install.jpg", title: "Primary Stage Build" },
                  { src: "/assets/images/Fab50-runway.jpg", title: "Runway Production" },
                  { src: "/assets/images/Mohammad-Ali.jpg", title: "Iconic Presentations" },
                  { src: "/assets/images/Event-OQuinn-Party-hall.jpg", title: "Grand Gala Hall" },
                  { src: "/assets/images/stage.jpg", title: "Custom Set Design" },
                  { src: "/assets/images/Flame.jpg", title: "Ceremonial Activation" },
                  { src: "/assets/images/Lightbox-Bar-4.jpg", title: "Bespoke Environments" },
                  { src: "/assets/images/subic-world.jpg", title: "Global Coordination" },
                  { src: "/assets/images/Blast-off-with-hines.jpg", title: "Corporate Milestones" },
                  { src: "/assets/images/Event-Lighted-Centerpiece.jpg", title: "Atmospheric Details" },
                ].map((item, idx) => (
                  <div 
                    key={idx}
                    className="relative w-[300px] md:w-[450px] aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl group border border-zinc-200 bg-white"
                  >
                    <img 
                      src={item.src} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <p className="text-white font-medium text-lg">{item.title}</p>
                      <p className="text-white/60 text-xs uppercase tracking-widest mt-1">Project Insight</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center">
          <Button to="/work" variant="secondary" className="px-10 py-4 text-base">
            View More
          </Button>
        </div>
      </section>

      {/* Section: Select Clients (Logos Carousel) */}
      <section className="py-24 bg-white border-b border-zinc-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-4">Trusted By Visionary Brands</div>
        </div>
        <div className="relative">
          <div className="flex overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap gap-24 items-center py-4">
              {[
                '/assets/images/logo1-1.webp',
                '/assets/images/logo3-1.webp',
                '/assets/images/logo4-1.webp',
                '/assets/images/logo5-1.webp',
                '/assets/images/logo6-1.webp',
                '/assets/images/logo7-1.webp',
                '/assets/images/MorrowEnergy_hover.webp',
                '/assets/images/MorrowRenewables_hover.webp',
                '/assets/images/ambrose_hover.webp',
                '/assets/images/hbg_hover.webp',
                '/assets/images/ima_hover.webp',
                '/assets/images/stagingsolutions_hover.webp',
              ].map((logo, idx) => (
                <div key={idx} className="flex-shrink-0">
                  <img 
                    src={logo} 
                    alt={`Client Logo ${idx + 1}`} 
                    className="h-16 md:h-24 w-auto object-contain transition-all duration-500 opacity-80 hover:opacity-100 px-4"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
              {/* Duplicate for seamless infinite scroll */}
              {[
                '/assets/images/logo1-1.webp',
                '/assets/images/logo3-1.webp',
                '/assets/images/logo4-1.webp',
                '/assets/images/logo5-1.webp',
                '/assets/images/logo6-1.webp',
                '/assets/images/logo7-1.webp',
                '/assets/images/MorrowEnergy_hover.webp',
                '/assets/images/MorrowRenewables_hover.webp',
                '/assets/images/ambrose_hover.webp',
                '/assets/images/hbg_hover.webp',
                '/assets/images/ima_hover.webp',
                '/assets/images/stagingsolutions_hover.webp',
              ].map((logo, idx) => (
                <div key={`dup-${idx}`} className="flex-shrink-0">
                  <img 
                    src={logo} 
                    alt={`Client Logo ${idx + 1}`} 
                    className="h-16 md:h-24 w-auto object-contain transition-all duration-500 opacity-80 hover:opacity-100 px-4"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 bg-slate-950 text-white px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
            <SectionHeader 
            centered
            subtitle="Voices"
            title="What Leaders Say"
            light={true}
          />
          
          <div className="relative mt-16 max-w-5xl mx-auto">
            <div className="relative min-h-[450px] md:min-h-[400px] flex items-center justify-center">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentTestimonial}
                  custom={direction}
                  variants={{
                    enter: (direction: number) => ({
                      x: direction > 0 ? 1000 : -1000,
                      opacity: 0,
                      scale: 0.95
                    }),
                    center: {
                      zIndex: 1,
                      x: 0,
                      opacity: 1,
                      scale: 1
                    },
                    exit: (direction: number) => ({
                      zIndex: 0,
                      x: direction < 0 ? 1000 : -1000,
                      opacity: 0,
                      scale: 0.95
                    })
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.4 }
                  }}
                  className="absolute inset-0 flex flex-col md:flex-row items-center gap-12"
                >
                  <div className="w-full text-center">
                    <div className="text-6xl text-blue-600 font-serif mb-6 leading-none opacity-50">“</div>
                    <p className="text-lg md:text-xl font-light leading-relaxed italic mb-10 text-slate-300 max-w-3xl mx-auto">
                      {current.content}
                    </p>
                    <div>
                      <div className="text-xl font-bold tracking-tight text-white mb-1">{current.name}</div>
                      <div className="text-sm text-blue-500 uppercase tracking-widest font-bold">
                        {current.role} at {current.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-12 md:mt-0 md:absolute md:top-1/2 md:-translate-y-1/2 md:-inset-x-12 z-10">
              <button
                onClick={() => paginateTestimonial(-1)}
                className="p-4 bg-white/5 hover:bg-blue-600 text-white rounded-full transition-all border border-white/10 group"
              >
                <ChevronLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
              </button>
              <button
                onClick={() => paginateTestimonial(1)}
                className="p-4 bg-white/5 hover:bg-blue-600 text-white rounded-full transition-all border border-white/10 group"
              >
                <ChevronRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-12">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentTestimonial ? 1 : -1);
                    setCurrentTestimonial(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentTestimonial ? 'w-12 bg-blue-600' : 'w-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Callout Section */}
      <section className="py-32 bg-white px-6 md:px-12">
        <div className="max-w-5xl mx-auto bg-slate-900 p-12 md:p-24 text-center text-white relative overflow-hidden rounded-[4rem] group">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--color-blue-600)_0%,_transparent_100%)] transition-transform duration-1000 group-hover:scale-110"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-light tracking-tighter mb-8 max-w-2xl mx-auto">
              Ready to <br /><span className="italic text-blue-400">Compose?</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-12 font-light max-w-xl mx-auto">
              Our team is ready to bring your visionary ideas to life with precision, elegance, and scale. Let's build something unforgettable.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Button to="/contact" variant="secondary" className="px-10 py-4 text-base bg-blue-600 hover:bg-blue-700 text-white border-0">Start Your Project</Button>
              <Button to="/services" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black px-10 py-4 text-base">Explore the Ecosystem</Button>
            </div>
          </div>
        </div>
      </section>

    </PageTransition>
  );
}
