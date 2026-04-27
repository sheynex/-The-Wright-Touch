/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SectionHeader } from '../components/SectionHeader';
import { PageTransition } from '../components/PageTransition';
import { motion } from 'motion/react';

const GALLERY_IMAGES = [
  { src: "/assets/images/AllStar.jpg", title: "All Star Event", size: "large" },
  { src: "/assets/images/coca-cola-stage-install.jpg", title: "Coca Cola Stage", size: "tall" },
  { src: "/assets/images/Fab50-runway.jpg", title: "Fab 50 Runway", size: "small" },
  { src: "/assets/images/Mohammad-Ali.jpg", title: "Mohammad Ali Tribute", size: "small" },
  { src: "/assets/images/Event-OQuinn-Party-hall.jpg", title: "O'Quinn Party Hall", size: "large" },
  { src: "/assets/images/stage.jpg", title: "Custom Stage Setup", size: "small" },
  { src: "/assets/images/Flame.jpg", title: "Olympic Flame Activation", size: "small" },
  { src: "/assets/images/Lightbox-Bar-4.jpg", title: "Lightbox Bar Design", size: "tall" },
  { src: "/assets/images/subic-world.jpg", title: "Subic World Event", size: "small" },
  { src: "/assets/images/Blast-off-with-hines.jpg", title: "Hines Launch", size: "small" },
  { src: "/assets/images/Event-Lighted-Centerpiece.jpg", title: "Atmospheric Lighting", size: "small" },
  { src: "/assets/images/event-hall.jpg", title: "Grand Hall Venue", size: "large" },
  { src: "/assets/images/event-room-guest.jpg", title: "Guest Experience", size: "small" },
  { src: "/assets/images/hines-2007.jpg", title: "Hines 2007 Celebration", size: "small" },
  { src: "/assets/images/light-with-hoop.jpg", title: "Creative Lighting Art", size: "tall" },
  { src: "/assets/images/message-boards.jpg", title: "Interactive Boards", size: "small" },
  { src: "/assets/images/Fab50-Stage-Set.jpg", title: "Fab 50 Stage Set", size: "small" },
  { src: "/assets/images/Fab50-runway-model-1.jpg", title: "Fashion Production", size: "tall" },
  { src: "/assets/images/Dec4Event-1.jpg", title: "December Gala", size: "small" },
  { src: "/assets/images/DSC_8457.jpg", title: "Event Detail", size: "small" },
  { src: "/assets/images/CourtYard.jpg", title: "Courtyard Setup", size: "small" },
  { src: "/assets/images/Event-OQuinn-Party.jpg", title: "O'Quinn Celebration", size: "small" },
];

export default function Work() {
  return (
    <PageTransition>
      <section className="pt-40 pb-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <SectionHeader 
              subtitle="Portfolio"
              title="Moments of Excellence"
            />
            <p className="mt-6 text-slate-500 max-w-2xl font-medium">
              A curated selection of our most impactful event productions, coordinated logistics, and bespoke brand activations delivered with precision.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
            {GALLERY_IMAGES.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.8 }}
                className={`relative group overflow-hidden rounded-2xl bg-slate-100 ${
                  item.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                  item.size === 'tall' ? 'md:row-span-2' : ''
                }`}
              >
                <img 
                  src={item.src} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-1">Archive {idx + 1}</p>
                  <h3 className="text-white text-lg font-bold leading-tight">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Suggestion */}
      <section className="py-24 bg-slate-50 px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">See a future for your project here?</h2>
          <p className="text-slate-500 font-medium mb-10">We are currently accepting inquiries for late 2026 and 2027 developments.</p>
          <a 
            href="/contact"
            className="inline-block px-10 py-4 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-slate-800 transition-all"
          >
            Secure Partnership
          </a>
        </div>
      </section>
    </PageTransition>
  );
}
