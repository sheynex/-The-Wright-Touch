/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../constants';
import { Button } from './Button';

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => (prev + newDirection + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 8000);
    return () => clearInterval(timer);
  }, [paginate]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="relative min-h-[850px] md:h-[95vh] bg-white overflow-hidden group">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.4 }
          }}
          className="absolute inset-0 top-20 md:top-24"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 h-full flex flex-col-reverse md:flex-row items-center py-8 md:py-0 overflow-y-auto md:overflow-hidden">
            {/* Left Side: Content */}
            <div className="w-full md:w-[40%] h-auto md:h-full flex flex-col justify-center z-10 my-8 md:my-0">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="space-y-6 md:space-y-8"
              >
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest rounded transition-all">
                  The Wright Touch Excellence
                </span>
                <h1 className="text-3xl md:text-5xl font-bold leading-[1.1] text-slate-900 tracking-tight">
                  {HERO_SLIDES[current].title.split(' ').slice(0, 2).join(' ')}{' '}
                  <span className="text-blue-600">{HERO_SLIDES[current].title.split(' ').slice(2).join(' ')}</span>
                </h1>
                <p className="text-base md:text-lg text-slate-500 max-w-md leading-relaxed font-medium">
                  {HERO_SLIDES[current].subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Button to={HERO_SLIDES[current].ctaLink} className="group whitespace-nowrap">
                    {HERO_SLIDES[current].ctaText}
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button to="/services" variant="outline" className="whitespace-nowrap">Learn More</Button>
                </div>
              </motion.div>
            </div>

            {/* Right Side: Image Slider Card */}
            <div className="w-full md:w-[60%] h-auto md:h-full py-4 md:py-12 flex items-center justify-center md:justify-end">
              <div className="relative w-full md:w-5/6 h-[300px] md:h-[500px] bg-slate-100 rounded-3xl overflow-hidden shadow-2xl ring-12 ring-slate-900/5 border-[12px] border-white focus-within:ring-blue-600/20 transition-all">
                <motion.img
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.5 }}
                  src={HERO_SLIDES[current].image}
                  alt={HERO_SLIDES[current].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Text overlay removed as requested */}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-0 right-0 max-w-[95%] mx-auto pointer-events-none hidden md:flex items-center justify-between z-30">
        <button
          onClick={() => paginate(-1)}
          className="pointer-events-auto w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/80 backdrop-blur-sm border border-slate-100 flex items-center justify-center text-slate-900 hover:bg-white hover:scale-110 transition-all shadow-xl group/btn"
        >
          <ChevronLeft className="w-5 h-5 md:w-7 md:h-7 group-hover/btn:-translate-x-0.5 transition-transform" />
        </button>
        <button
          onClick={() => paginate(1)}
          className="pointer-events-auto w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/80 backdrop-blur-sm border border-slate-100 flex items-center justify-center text-slate-900 hover:bg-white hover:scale-110 transition-all shadow-xl group/btn"
        >
          <ChevronRight className="w-5 h-5 md:w-7 md:h-7 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>

    </div>
  );
}
