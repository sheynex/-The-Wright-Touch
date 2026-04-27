/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SectionHeader } from '../components/SectionHeader';
import { PageTransition } from '../components/PageTransition';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES } from '../constants';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';

export default function Services() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto relative">
          <SectionHeader 
            subtitle="Expertise"
            title="Services & Capabilities"
          />
          <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-3xl">
            At The Wright Touch, our services are designed to remove friction, elevate execution, and deliver experiences that feel effortless—no matter the scale. By uniting strategy, creative, and production under one roof, we provide a fully orchestrated approach that allows visionary ideas to move seamlessly from concept to reality.
          </p>
          <div className="text-[15vw] font-black absolute -top-10 -right-20 opacity-[0.01] pointer-events-none select-none">
            SERVICES
          </div>
        </div>
      </section>

      {/* Full Grid */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
            {SERVICES.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 md:px-12 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeader 
                subtitle="Methodology"
                title="The Wright Touch Orchestration"
                light={true}
              />
              <div className="space-y-12">
                {[
                  { step: '01', title: 'Strategic Discovery', desc: 'We partner to define purpose, audience, and impact—translating business objectives into compelling narratives.' },
                  { step: '02', title: 'Creative Development', desc: 'Crafting the visual identity and thematic systems that ensure your brand is elevated and immersive.' },
                  { step: '03', title: 'Precision Production', desc: 'Managing every operational detail and show requirement to execute complex experiences flawlessly.' },
                  { step: '04', title: 'Global Logistics', desc: 'Leveraging our manufacturing network to source and build with efficiency, speed, and cost control.' }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-8 group"
                  >
                    <span className="text-4xl font-black text-slate-800 group-hover:text-blue-600 transition-colors duration-500">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-500 font-medium text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-slate-900 border border-slate-800 p-12 flex flex-col justify-center rounded-[3rem] shadow-2xl">
                <div className="text-[10px] font-bold tracking-widest text-slate-500 mb-8 uppercase">Key Commitments</div>
                <ul className="space-y-6">
                  {['Single Point of Accountability', 'Uncompromising Detail', 'Global Manufacturing Scale', 'Strategic Alignment', 'Cost Protection', 'Seamless Orchestration'].map((d, i) => (
                    <li key={i} className="flex items-center gap-4 text-slate-300 font-medium text-sm">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ or Micro-CTA */}
      <section className="py-24 bg-white px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-8">Need a specialized solution?</h2>
          <p className="text-slate-500 font-medium text-lg mb-12 leading-relaxed">
            While our core capabilities cover a broad spectrum, we often architect bespoke solutions for unique industry challenges. Let's discuss your specific needs.
          </p>
          <div className="flex justify-center gap-4">
            <Button to="/contact" className="rounded-full px-10 py-4 uppercase text-[10px] tracking-widest">Get Started Now</Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
