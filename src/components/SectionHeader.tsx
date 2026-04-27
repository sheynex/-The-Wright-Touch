/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  title: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeader({ title, subtitle, centered = false, light = false }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <span className={`inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded ${light ? 'bg-zinc-800 text-zinc-300' : 'bg-blue-50 text-blue-600'}`}>
          {subtitle}
        </span>
        <h2 className={`text-2xl md:text-4xl font-bold tracking-tight mb-6 ${light ? 'text-white' : 'text-slate-900'}`}>
          {title}
        </h2>
      </motion.div>
    </div>
  );
}
