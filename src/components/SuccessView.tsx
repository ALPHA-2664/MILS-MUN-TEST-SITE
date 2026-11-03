import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Calendar,
  Clock,
  User,
  ShieldAlert,
  ArrowLeft,
  Printer,
  Download,
  Share2,
} from 'lucide-react';
import { RegistrationRecord } from '../types';

interface SuccessViewProps {
  registrationData: {
    registrationId: string;
    fullName: string;
    submissionDate: string;
    status: string;
    email: string;
    schoolName: string;
    gradeLevel: string;
    ticketPrice: number;
    receiptDriveUrl?: string;
  };
  onReturnHome: () => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({
  registrationData,
  onReturnHome,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(registrationData.registrationId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-2xl mx-auto py-8 sm:py-12 px-4 sm:px-6">
      {/* Official Certificate / Receipt Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-blue-100 shadow-xl shadow-blue-900/10 text-center relative overflow-hidden">
        {/* Subtle decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#123c69] via-blue-500 to-[#123c69]" />

        {/* MILSMUN Official Logo */}
        <div className="flex justify-center mb-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-white border border-blue-100 shadow-md">
            <img
              src="/milsmun-logo.jpeg"
              alt="MILSMUN Logo"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-[#123c69] mb-3">
          <CheckCircle2 className="w-4 h-4 text-blue-600" />
          <span>OFFICIAL REGISTRATION RECEIPT</span>
        </div>

        {/* Success Heading */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#103254] tracking-tight">
          REGISTRATION SUBMITTED SUCCESSFULLY!
        </h1>

        {/* Success Message */}
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
          Thank you for registering for <strong>MILSMUN 2026–2027</strong>. Your registration information and payment proof have been received.
        </p>

        {/* Unique Registration ID Callout */}
        <div className="mt-8 bg-gradient-to-b from-[#f2f7fc] to-[#e8f1f9] p-5 sm:p-6 rounded-2xl border border-blue-200">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Your Unique Registration ID
          </span>
          <div className="mt-1 flex items-center justify-center gap-3">
            <span className="text-2xl sm:text-3xl font-mono font-black text-[#103254] tracking-wide">
              {registrationData.registrationId}
            </span>
            <button
              onClick={handleCopyId}
              className="p-2 rounded-xl bg-white text-[#123c69] hover:bg-blue-50 border border-blue-200 transition-all shadow-xs"
              title="Copy Registration ID"
            >
              {copied ? (
                <Check className="w-5 h-5 text-emerald-600" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </button>
          </div>
          {copied && (
            <p className="text-xs font-bold text-emerald-700 mt-1">Copied to clipboard!</p>
          )}
        </div>

        {/* Key Delegate Details Table */}
        <div className="mt-8 divide-y divide-slate-100 text-left text-xs sm:text-sm bg-[#fafcfe] rounded-2xl p-5 border border-slate-200/80">
          <div className="py-2.5 flex justify-between items-center">
            <span className="text-slate-500 font-medium">Delegate Full Name</span>
            <span className="font-bold text-[#103254]">{registrationData.fullName}</span>
          </div>

          <div className="py-2.5 flex justify-between items-center">
            <span className="text-slate-500 font-medium">Conference Dates</span>
            <span className="font-semibold text-blue-900 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              <span>4, 5, 6 February 2027</span>
            </span>
          </div>

          <div className="py-2.5 flex justify-between items-center">
            <span className="text-slate-500 font-medium">Submission Timestamp</span>
            <span className="font-mono text-slate-700">{registrationData.submissionDate}</span>
          </div>

          <div className="py-2.5 flex justify-between items-center">
            <span className="text-slate-500 font-medium">Grade & School</span>
            <span className="text-slate-700 font-medium">
              {registrationData.gradeLevel} &bull; {registrationData.schoolName}
            </span>
          </div>

          <div className="py-2.5 flex justify-between items-center">
            <span className="text-slate-500 font-medium">Payment Status</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300">
              <Clock className="w-3.5 h-3.5" />
              <span>PENDING PAYMENT VERIFICATION</span>
            </span>
          </div>
        </div>

        {/* Verification Notice */}
        <div className="mt-6 p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-left flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed">
            <p className="font-bold">Important Review Notice:</p>
            <p className="mt-1">
              Your payment will be reviewed by the MILSMUN organizing team. Please keep your registration ID for future reference. A screenshot is an initial proof of payment and is verified against bank records before committee allocation.
            </p>
          </div>
        </div>

        {/* Actions: Print / Home */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition-colors shadow-xs"
          >
            <Printer className="w-4 h-4 text-blue-600" />
            <span>Print Registration Slip</span>
          </button>

          <button
            onClick={onReturnHome}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-[#123c69] hover:bg-[#184d84] text-xs sm:text-sm font-bold text-white transition-all shadow-md shadow-blue-950/20"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
};
