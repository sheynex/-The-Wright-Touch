/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="mb-8 inline-block">
              <img 
                src="/assets/images/the-wright-touch-logo.png" 
                alt="The Wright Touch" 
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-slate-400 font-light leading-relaxed mb-8 max-w-xs text-sm">
              Strategic Experience Design, Creative Direction, and Production Orchestration for visionary brands.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-slate-800 rounded-full hover:bg-blue-600 hover:border-blue-600 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-slate-800 rounded-full hover:bg-blue-600 hover:border-blue-600 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-slate-800 rounded-full hover:bg-blue-600 hover:border-blue-600 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase mb-8 text-slate-500">Navigation</h4>
            <ul className="space-y-4 font-light text-slate-300">
              <li><Link to="/about" className="hover:text-blue-500 transition-colors">Our Origin</Link></li>
              <li><Link to="/services" className="hover:text-blue-500 transition-colors">Expertise</Link></li>
              <li><Link to="/work" className="hover:text-blue-500 transition-colors">Achievements</Link></li>
              <li><Link to="/team" className="hover:text-blue-500 transition-colors">The Collective</Link></li>
              <li><Link to="/contact" className="hover:text-blue-500 transition-colors">Initiate</Link></li>
            </ul>
          </div>

          {/* Services Quick */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase mb-8 text-slate-500">Specializations</h4>
            <ul className="space-y-4 font-light text-slate-300">
              <li><Link to="/services" className="hover:text-blue-500 transition-colors">Experience Strategy</Link></li>
              <li><Link to="/services" className="hover:text-blue-500 transition-colors">Creative Orchestration</Link></li>
              <li><Link to="/services" className="hover:text-blue-500 transition-colors">Technical Architecture</Link></li>
              <li><Link to="/services" className="hover:text-blue-500 transition-colors">Production Logistics</Link></li>
              <li><Link to="/services" className="hover:text-blue-500 transition-colors">Innovation Consulting</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase mb-8 text-slate-500">Global Hub</h4>
            <ul className="space-y-6 font-light text-slate-300">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-slate-500 shrink-0" />
                <span>Houston, Texas</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-slate-500 shrink-0" />
                <span>(713) 664 7582</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-5 h-5 text-slate-500 shrink-0" />
                <span>hello@thewrighttouch.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm font-light">
            © {currentYear} The Wright Touch. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-medium text-slate-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
