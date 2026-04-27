/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SectionHeader } from '../components/SectionHeader';
import { PageTransition } from '../components/PageTransition';
import { TEAM } from '../constants';
import { Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export default function Team() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-40 pb-24 px-6 md:px-12 bg-zinc-50 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            subtitle="Leadership"
            title="Jamie Wright"
          />
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Jamie Wright - Membership & Board Service */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-600 mb-8">Membership & Board Service</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h4 className="text-lg font-medium text-zinc-900 border-b border-zinc-100 pb-4">The Daughters of Cincinnati</h4>
                <p className="text-zinc-600 font-light leading-relaxed text-sm">
                  Wright is a member of The Daughters of Cincinnati, recognized as the oldest patriotic society for women in the United States, founded in 1894. Membership is limited to women who can trace direct lineage to officers of the Continental Army who served in the American Revolutionary War and were members of the original Society of the Cincinnati.
                </p>
                <p className="text-zinc-600 font-light leading-relaxed text-sm">
                  The Society of the Cincinnati itself was established in 1783 by officers of the Continental Army to preserve the ideals and memory of the American Revolution. The organization continues that mission through historical preservation, education, and patriotic service, maintaining a strong connection to the founding generation of the United States.
                </p>
              </div>

              <div className="space-y-6">
                <h4 className="text-lg font-medium text-zinc-900 border-b border-zinc-100 pb-4">The Children of the Doolittle Raiders</h4>
                <p className="text-zinc-600 font-light leading-relaxed text-sm">
                  Wright serves on the Board of Directors for The Children of the Doolittle Raiders, a lineage-based organization honoring the legacy of the 80 airmen who participated in the historic Doolittle Raid on April 18, 1942, during World War II. Led by Lt. Col. James "Jimmy" Doolittle, the mission marked the first U.S. air raid on the Japanese home islands following the attack on Pearl Harbor.
                </p>
                <p className="text-zinc-600 font-light leading-relaxed text-sm">
                  Though militarily limited in damage, the raid had enormous symbolic importance, boosting American morale and demonstrating U.S. resolve. Membership is restricted to direct descendants of the Raiders, preserving their stories and sacrifices through historical education and public commemorations.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-zinc-100">
              <p className="text-zinc-500 font-light italic leading-relaxed">
                "Wright’s involvement in both organizations reflects a deep familial connection to two defining periods in American history—the founding of the nation and a pivotal moment in World War II. As a board member of the Children of the Doolittle Raiders, she helps carry forward the legacy of her grandfather, who served as the bombardier on Plane #13 during the raid, ensuring that this remarkable chapter of courage and innovation continues to be remembered."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

    </PageTransition>
  );
}
