import React from 'react';
import { Calendar, ChevronRight, CheckCircle2, ShieldCheck, Award, Globe2, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onRegisterClick: () => void;
  onStatusClick: () => void;
  isRegistrationOpen: boolean;
  ticketPrice: number;
  currency: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRegisterClick,
  onStatusClick,
  isRegistrationOpen,
  ticketPrice,
  currency,
}) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#f5f9fd] via-white to-white py-12 sm:py-16 lg:py-20 border-b border-blue-50">
      {/* Decorative background subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial from-blue-200/30 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Crest & Emblem Badge */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full p-1 bg-white shadow-xl shadow-blue-900/10 border border-blue-100 flex items-center justify-center transition-transform hover:scale-102">
            <img
              src="/milsmun-logo.jpeg"
              alt="Official MILSMUN Logo"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div className="inline-flex items-center gap-2 mt-4 px-3.5 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-xs font-semibold text-[#103254]">
            <Globe2 className="w-3.5 h-3.5 text-blue-600" />
            <span>Official Model United Nations Delegation Portal</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0f2a4a]">
          MILSMUN <span className="text-[#1f64aa]">2026–2027</span>
        </h1>

        {/* Official Conference Dates Prominent Banner */}
        <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-blue-100/90 text-sm sm:text-base font-bold text-[#103254]">
          <Calendar className="w-5 h-5 text-blue-600" />
          <span>Conference Dates:</span>
          <div className="flex items-center gap-1.5 text-[#1f64aa]">
            <span className="bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200/60 font-semibold text-xs sm:text-sm">
              4 February 2027
            </span>
            <span className="text-slate-400 font-normal">•</span>
            <span className="bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200/60 font-semibold text-xs sm:text-sm">
              5 February 2027
            </span>
            <span className="text-slate-400 font-normal">•</span>
            <span className="bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200/60 font-semibold text-xs sm:text-sm">
              6 February 2027
            </span>
          </div>
        </div>

        {/* Welcome Message */}
        <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
          Welcome to the official registration portal for MILSMUN 2026–2027. Engage in high-level diplomacy, negotiate critical global resolutions, and represent your assigned nation in Cairo.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          {isRegistrationOpen ? (
            <button
              onClick={onRegisterClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-white bg-[#123c69] hover:bg-[#194f87] active:scale-98 shadow-md shadow-blue-950/25 transition-all text-base"
            >
              <span>REGISTER NOW</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="px-6 py-3 rounded-xl bg-slate-100 text-slate-600 font-semibold text-sm border border-slate-300">
              Registration Currently Closed
            </div>
          )}

          <button
            onClick={onStatusClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[#123c69] bg-white hover:bg-blue-50/70 border border-blue-200 shadow-xs transition-all text-sm"
          >
            <span>Check Submitted Registration</span>
          </button>
        </div>

        {/* 4-Step Explanation Cards */}
        <div className="mt-14 pt-8 border-t border-slate-200/70">
          <div className="text-center mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-blue-900/80">
              The 4-Step Registration Process
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Complete the verified application steps to reserve your delegate seat.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {/* Step 1 */}
            <div className="bg-white rounded-xl p-5 border border-blue-100/80 shadow-xs hover:border-blue-300 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#123c69] font-bold flex items-center justify-center text-sm mb-3">
                1
              </div>
              <h3 className="font-bold text-sm text-[#0f2a4a]">Date of Birth</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Confirm your birth date using the validated calendar selector.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-xl p-5 border border-blue-100/80 shadow-xs hover:border-blue-300 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#123c69] font-bold flex items-center justify-center text-sm mb-3">
                2
              </div>
              <h3 className="font-bold text-sm text-[#0f2a4a]">Delegate Information</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Provide your contact information, school, grade level, and health details.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-xl p-5 border border-blue-100/80 shadow-xs hover:border-blue-300 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#123c69] font-bold flex items-center justify-center text-sm mb-3">
                3
              </div>
              <h3 className="font-bold text-sm text-[#0f2a4a]">MUN Experience</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Detail past conferences, committees, and prior leadership or delegate roles.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-xl p-5 border border-blue-100/80 shadow-xs hover:border-blue-300 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#123c69] font-bold flex items-center justify-center text-sm mb-3">
                4
              </div>
              <h3 className="font-bold text-sm text-[#0f2a4a]">Payment & InstaPay Proof</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Transfer via InstaPay and securely upload your receipt screenshot.
              </p>
            </div>
          </div>
        </div>

        {/* Security & Cloud Sync Notice */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Automated Google Drive & Google Sheets Archival</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>Secure InstaPay Verification Process</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Official Diplomatic Certificate on Completion</span>
          </div>
        </div>
      </div>
    </div>
  );
};
