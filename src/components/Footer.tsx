import React from 'react';
import { Calendar, Mail, MapPin, Shield, Lock, Search } from 'lucide-react';

interface FooterProps {
  onRegisterClick: () => void;
  onStatusClick: () => void;
  onAdminClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onRegisterClick,
  onStatusClick,
  onAdminClick,
}) => {
  return (
    <footer className="bg-[#0c2844] text-white pt-16 pb-12 border-t border-blue-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-blue-900/50">
          {/* Col 1: Brand & Logo */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-white p-0.5">
                <img
                  src="/milsmun-logo.jpeg"
                  alt="MILSMUN Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight">
                  MILSMUN 2026–2027
                </span>
                <p className="text-xs text-blue-200">
                  Model United Nations Official Delegation
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-md">
              MILSMUN brings together ambitious high school and middle school delegates to simulate the United Nations, tackle global geopolitical challenges, and cultivate the next generation of diplomatic leaders.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800 text-xs font-semibold text-blue-200">
                <Calendar className="w-3.5 h-3.5 text-blue-400" />
                <span>4, 5, 6 February 2027</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800 text-xs font-semibold text-blue-200">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>Cairo, Egypt</span>
              </span>
            </div>
          </div>

          {/* Col 2: Delegate Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-300">
              Delegate Portal
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button
                  onClick={onRegisterClick}
                  className="hover:text-white transition-colors"
                >
                  Register Now (4 Steps)
                </button>
              </li>
              <li>
                <button
                  onClick={onStatusClick}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5 text-blue-400" />
                  <span>Check Registration Status</span>
                </button>
              </li>
              <li>
                <span className="text-slate-400">Payment via InstaPay</span>
              </li>
              <li>
                <span className="text-slate-400">Delegate Preparation Kit (Coming Soon)</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Organizing Secretariat */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-300">
              Secretariat Support
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>secretariat@milsmun.org</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Finance &amp; InstaPay Verification</span>
              </li>
              <li className="pt-2">
                <button
                  onClick={onAdminClick}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-800 text-blue-200 text-xs transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  <span>Organizing Committee Login</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>
            &copy; {new Date().getFullYear()} MILSMUN (Model United Nations). All rights reserved.
          </p>
          <p className="text-slate-400 text-center sm:text-right">
            Official Conference Dates: 4–6 February 2027 &bull; Cairo, Egypt
          </p>
        </div>
      </div>
    </footer>
  );
};
