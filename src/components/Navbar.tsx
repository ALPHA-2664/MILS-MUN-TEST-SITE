import React from 'react';
import { Calendar, Shield, Search, Lock } from 'lucide-react';

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenStatusCheck: () => void;
  onOpenAdmin: () => void;
  isRegistrationOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenRegister,
  onOpenStatusCheck,
  onOpenAdmin,
  isRegistrationOpen,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Title */}
          <div className="flex items-center gap-3.5 sm:gap-4">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full overflow-hidden ring-2 ring-blue-700/20 shadow-xs bg-white">
              <img
                src="/milsmun-logo.jpeg"
                alt="MILSMUN Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-[#103254]">
                  MILSMUN
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80">
                  2026–2027
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                Model United Nations Official Registration Portal
              </p>
            </div>
          </div>

          {/* Conference Dates Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f0f7fe] border border-blue-200/70 text-xs font-semibold text-[#123c69]">
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span>4, 5, 6 February 2027</span>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenStatusCheck}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-[#123c69] hover:bg-slate-100 rounded-lg transition-colors"
              title="Look up your registration status"
            >
              <Search className="w-4 h-4 text-blue-600" />
              <span className="hidden md:inline">Check Status</span>
            </button>

            <button
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-slate-500 hover:text-[#123c69] hover:bg-slate-100 rounded-lg transition-colors"
              title="Organizing Committee Portal"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Admin</span>
            </button>

            {isRegistrationOpen ? (
              <button
                onClick={onOpenRegister}
                className="inline-flex items-center justify-center px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg text-white bg-[#123c69] hover:bg-[#1a4f88] active:scale-98 transition-all shadow-sm shadow-blue-950/20"
              >
                Register Now
              </button>
            ) : (
              <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-500 border border-slate-200">
                Registration Closed
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
