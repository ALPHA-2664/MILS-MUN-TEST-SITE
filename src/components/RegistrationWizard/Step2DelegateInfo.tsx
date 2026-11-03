import React, { useState } from 'react';
import { GradeLevel } from '../../types';
import { AlertCircle, ArrowLeft, ArrowRight, Check, HelpCircle } from 'lucide-react';

interface Step2Props {
  formData: {
    fullName: string;
    phoneCountryCode: string;
    phoneNumber: string;
    email: string;
    emergencyContact: string;
    schoolName: string;
    gradeLevel: GradeLevel | '';
    allergies: string;
  };
  onChange: (fields: Partial<Step2Props['formData']>) => void;
  onNext: () => void;
  onBack: () => void;
}

const COUNTRY_CODES = [
  { code: '+20', label: '🇪🇬 Egypt (+20)' },
  { code: '+966', label: '🇸🇦 Saudi Arabia (+966)' },
  { code: '+971', label: '🇦🇪 UAE (+971)' },
  { code: '+965', label: '🇰🇼 Kuwait (+965)' },
  { code: '+974', label: '🇶🇦 Qatar (+974)' },
  { code: '+962', label: '🇯🇴 Jordan (+962)' },
  { code: '+961', label: '🇱🇧 Lebanon (+961)' },
  { code: '+44', label: '🇬🇧 United Kingdom (+44)' },
  { code: '+1', label: '🇺🇸 / 🇨🇦 US / Canada (+1)' },
  { code: '+33', label: '🇫🇷 France (+33)' },
  { code: '+49', label: '🇩🇪 Germany (+49)' },
  { code: '+39', label: '🇮🇹 Italy (+39)' },
  { code: '+90', label: '🇹🇷 Turkey (+90)' },
];

const GRADE_LEVELS: GradeLevel[] = [
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Grade 12',
];

export const Step2DelegateInfo: React.FC<Step2Props> = ({
  formData,
  onChange,
  onNext,
  onBack,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full legal name.';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required.';
    } else {
      const cleanPhone = formData.phoneNumber.replace(/[^0-9]/g, '');
      if (cleanPhone.length < 7) {
        newErrors.phoneNumber = 'Please enter a valid phone number with area/mobile digits.';
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please provide a valid email format (e.g., name@domain.com).';
      }
    }

    if (!formData.emergencyContact.trim()) {
      newErrors.emergencyContact = 'Emergency contact name and phone number is required.';
    }

    if (!formData.schoolName.trim()) {
      newErrors.schoolName = 'School name is required.';
    }

    if (!formData.gradeLevel) {
      newErrors.gradeLevel = 'Please select your grade level for the 2026–2027 academic year.';
    }

    if (!formData.allergies.trim()) {
      newErrors.allergies = 'Please state any allergies or write "None" if you have no health concerns.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleContinue} className="space-y-5">
      {/* 1. Full Name */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              1
            </span>
            <label className="text-base font-bold text-[#103254]">
              Full Name
            </label>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/70">
            REQUIRED
          </span>
        </div>
        <div className="mt-3">
          <input
            type="text"
            placeholder="Type your full legal name"
            value={formData.fullName}
            onChange={(e) => {
              onChange({ fullName: e.target.value });
              if (errors.fullName) setErrors({ ...errors, fullName: '' });
            }}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-[#fbfdfd]'
            } text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white transition-all`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>
      </div>

      {/* 2. Phone Number */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              2
            </span>
            <label className="text-base font-bold text-[#103254]">
              Phone Number
            </label>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/70">
            REQUIRED
          </span>
        </div>
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <div className="w-full sm:w-56 shrink-0">
            <select
              value={formData.phoneCountryCode}
              onChange={(e) => onChange({ phoneCountryCode: e.target.value })}
              className="w-full px-3 py-3 rounded-xl border border-slate-300 bg-[#fbfdfd] text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white transition-all"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <input
              type="tel"
              placeholder="e.g., 01012345678"
              value={formData.phoneNumber}
              onChange={(e) => {
                onChange({ phoneNumber: e.target.value });
                if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: '' });
              }}
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.phoneNumber ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-[#fbfdfd]'
              } text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white transition-all`}
            />
          </div>
        </div>
        {errors.phoneNumber && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.phoneNumber}</span>
          </p>
        )}
      </div>

      {/* 3. Email */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              3
            </span>
            <label className="text-base font-bold text-[#103254]">
              Email
            </label>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/70">
            REQUIRED
          </span>
        </div>
        <div className="mt-3">
          <input
            type="email"
            placeholder="e.g., delegate@example.com"
            value={formData.email}
            onChange={(e) => {
              onChange({ email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: '' });
            }}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.email ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-[#fbfdfd]'
            } text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white transition-all`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      {/* 4. Emergency Contact Name and Number */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              4
            </span>
            <label className="text-base font-bold text-[#103254]">
              Emergency Contact Name and Number
            </label>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/70">
            REQUIRED
          </span>
        </div>
        <div className="mt-3">
          <input
            type="text"
            placeholder="e.g., Parent/Guardian Name - +20 100 000 0000"
            value={formData.emergencyContact}
            onChange={(e) => {
              onChange({ emergencyContact: e.target.value });
              if (errors.emergencyContact) setErrors({ ...errors, emergencyContact: '' });
            }}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.emergencyContact ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-[#fbfdfd]'
            } text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white transition-all`}
          />
          {errors.emergencyContact && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.emergencyContact}</span>
            </p>
          )}
        </div>
      </div>

      {/* 5. School Name */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              5
            </span>
            <label className="text-base font-bold text-[#103254]">
              School Name
            </label>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/70">
            REQUIRED
          </span>
        </div>
        <div className="mt-3">
          <input
            type="text"
            placeholder="e.g., Modern International School"
            value={formData.schoolName}
            onChange={(e) => {
              onChange({ schoolName: e.target.value });
              if (errors.schoolName) setErrors({ ...errors, schoolName: '' });
            }}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.schoolName ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-[#fbfdfd]'
            } text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white transition-all`}
          />
          {errors.schoolName && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.schoolName}</span>
            </p>
          )}
        </div>
      </div>

      {/* 6. Grade Level During the 2026–2027 Academic Year */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-blue-100 shadow-xs">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              6
            </span>
            <div>
              <label className="text-base font-bold text-[#103254] block leading-snug">
                Grade level during the 2026–2027 academic year
              </label>
              {/* Reference Explanation */}
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed bg-blue-50/50 p-2.5 rounded-lg border border-blue-100">
                <HelpCircle className="w-3.5 h-3.5 inline mr-1 text-blue-600" />
                Please note that the grade levels are stated below using the Canadian/American system, so if you are in Year 10 under the British system, you would be in Grade 9 under the American system.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/70 shrink-0">
            REQUIRED
          </span>
        </div>

        {/* Selectable Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mt-4">
          {GRADE_LEVELS.map((g) => {
            const isSelected = formData.gradeLevel === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => {
                  onChange({ gradeLevel: g });
                  if (errors.gradeLevel) setErrors({ ...errors, gradeLevel: '' });
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                  isSelected
                    ? 'border-[#123c69] bg-[#123c69] text-white shadow-xs'
                    : 'border-slate-200 bg-[#fcfdfe] text-slate-700 hover:border-blue-300 hover:bg-blue-50/40'
                }`}
              >
                <span>{g}</span>
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center border text-[11px] ${
                    isSelected
                      ? 'border-white bg-white/20 text-white'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              </button>
            );
          })}
        </div>
        {errors.gradeLevel && (
          <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.gradeLevel}</span>
          </p>
        )}
      </div>

      {/* 7. Allergies or Health Concerns */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              7
            </span>
            <label className="text-base font-bold text-[#103254]">
              Do you have any allergies or health concerns?
            </label>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/70">
            REQUIRED
          </span>
        </div>
        <p className="text-xs text-slate-500 ml-10 mb-3">
          Required long-answer text area. Please state any medical considerations, dietary allergies, or write &ldquo;None&rdquo; if you have no health concerns.
        </p>
        <div className="mt-2">
          <textarea
            rows={3}
            placeholder="Type your answer (or type 'None')"
            value={formData.allergies}
            onChange={(e) => {
              onChange({ allergies: e.target.value });
              if (errors.allergies) setErrors({ ...errors, allergies: '' });
            }}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.allergies ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-[#fbfdfd]'
            } text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white transition-all`}
          />
          {errors.allergies && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.allergies}</span>
            </p>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3 rounded-xl font-semibold text-sm text-slate-600 hover:text-[#123c69] hover:bg-slate-100 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="submit"
          className="px-8 py-3 rounded-xl font-bold text-sm text-white bg-[#123c69] hover:bg-[#194f87] active:scale-98 shadow-sm transition-all flex items-center gap-2"
        >
          <span>Continue to MUN Experience</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
