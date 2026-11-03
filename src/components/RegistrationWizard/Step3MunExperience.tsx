import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Award, CheckCircle2, Circle } from 'lucide-react';

interface Step3Props {
  formData: {
    hasPreviousMun: boolean | null;
    munCount?: string;
    conferencesList?: string;
    committeesList?: string;
    positionsList?: string;
    munExperienceDescription?: string;
  };
  onChange: (fields: Partial<Step3Props['formData']>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const Step3MunExperience: React.FC<Step3Props> = ({
  formData,
  onChange,
  onNext,
  onBack,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (formData.hasPreviousMun === null) {
      newErrors.hasPreviousMun = 'Please select whether you have previous MUN experience.';
      setErrors(newErrors);
      return false;
    }

    if (formData.hasPreviousMun === true) {
      if (!formData.munCount || !formData.munCount.trim()) {
        newErrors.munCount = 'Please indicate how many conferences you have attended.';
      }
      if (!formData.conferencesList || !formData.conferencesList.trim()) {
        newErrors.conferencesList = 'Please mention the names of past conferences you attended.';
      }
      if (!formData.committeesList || !formData.committeesList.trim()) {
        newErrors.committeesList = 'Please list the committees you participated in.';
      }
      if (!formData.positionsList || !formData.positionsList.trim()) {
        newErrors.positionsList = 'Please mention the positions you held.';
      }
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
    <form onSubmit={handleContinue} className="space-y-6">
      {/* Main Experience Question Card */}
      <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              3
            </span>
            <label className="text-lg font-bold text-[#103254]">
              Have you participated in any Model United Nations (MUN) conferences before?
            </label>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200/70">
            REQUIRED
          </span>
        </div>

        <p className="text-xs text-slate-500 ml-11 mb-6">
          Whether you are a seasoned delegate or attending your very first conference, MILSMUN provides tailored committee allocations for all delegates.
        </p>

        {/* Binary Choice Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Option: YES */}
          <button
            type="button"
            onClick={() => {
              onChange({ hasPreviousMun: true });
              if (errors.hasPreviousMun) setErrors({ ...errors, hasPreviousMun: '' });
            }}
            className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
              formData.hasPreviousMun === true
                ? 'border-[#123c69] bg-blue-50/50 ring-2 ring-[#123c69]/20'
                : 'border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50/50'
            }`}
          >
            <div className="mt-0.5 shrink-0 text-[#123c69]">
              {formData.hasPreviousMun === true ? (
                <CheckCircle2 className="w-5 h-5 text-[#123c69] fill-blue-100" />
              ) : (
                <Circle className="w-5 h-5 text-slate-300" />
              )}
            </div>
            <div>
              <span className="font-bold text-sm text-[#103254] block">
                Yes, I have previous MUN experience.
              </span>
              <span className="text-xs text-slate-500 mt-1 block">
                I have participated in one or more high school/collegiate conferences before.
              </span>
            </div>
          </button>

          {/* Option: NO */}
          <button
            type="button"
            onClick={() => {
              onChange({
                hasPreviousMun: false,
                munCount: '0',
                conferencesList: 'N/A',
                committeesList: 'N/A',
                positionsList: 'N/A',
                munExperienceDescription: '',
              });
              if (errors.hasPreviousMun) setErrors({ ...errors, hasPreviousMun: '' });
            }}
            className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
              formData.hasPreviousMun === false
                ? 'border-[#123c69] bg-blue-50/50 ring-2 ring-[#123c69]/20'
                : 'border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50/50'
            }`}
          >
            <div className="mt-0.5 shrink-0 text-[#123c69]">
              {formData.hasPreviousMun === false ? (
                <CheckCircle2 className="w-5 h-5 text-[#123c69] fill-blue-100" />
              ) : (
                <Circle className="w-5 h-5 text-slate-300" />
              )}
            </div>
            <div>
              <span className="font-bold text-sm text-[#103254] block">
                No, this will be my first MUN conference.
              </span>
              <span className="text-xs text-slate-500 mt-1 block">
                MILSMUN will be my introductory diplomatic experience.
              </span>
            </div>
          </button>
        </div>

        {errors.hasPreviousMun && (
          <p className="mt-3 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.hasPreviousMun}</span>
          </p>
        )}
      </div>

      {/* Conditional Sub-questions when YES is selected */}
      {formData.hasPreviousMun === true && (
        <div className="space-y-4 pt-2">
          <div className="bg-blue-50/80 rounded-xl p-3.5 border border-blue-200/80 flex items-center gap-2 text-xs font-medium text-[#123c69]">
            <Award className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              Please detail your past experience below to assist the Secretariat in allocating appropriate committee difficulty and country assignments.
            </span>
          </div>

          {/* 1. How many MUN conferences */}
          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-[#103254]">
                1. How many MUN conferences have you participated in?
              </label>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                REQUIRED
              </span>
            </div>
            <select
              value={formData.munCount || ''}
              onChange={(e) => {
                onChange({ munCount: e.target.value });
                if (errors.munCount) setErrors({ ...errors, munCount: '' });
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-[#fcfdfd] text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white"
            >
              <option value="">Select number of conferences</option>
              <option value="1 conference">1 conference</option>
              <option value="2-3 conferences">2–3 conferences</option>
              <option value="4-6 conferences">4–6 conferences</option>
              <option value="7+ conferences">7+ conferences (Experienced Veteran)</option>
            </select>
            {errors.munCount && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.munCount}</span>
              </p>
            )}
          </div>

          {/* 2. Names of conferences */}
          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-[#103254]">
                2. Please mention the names of the conferences you have attended.
              </label>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                REQUIRED
              </span>
            </div>
            <input
              type="text"
              placeholder="e.g., AUC MUN 2025, Cairo MUN, BUE MUN"
              value={formData.conferencesList || ''}
              onChange={(e) => {
                onChange({ conferencesList: e.target.value });
                if (errors.conferencesList) setErrors({ ...errors, conferencesList: '' });
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-[#fcfdfd] text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white"
            />
            {errors.conferencesList && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.conferencesList}</span>
              </p>
            )}
          </div>

          {/* 3. Committees participated in */}
          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-[#103254]">
                3. What committees have you participated in?
              </label>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                REQUIRED
              </span>
            </div>
            <input
              type="text"
              placeholder="e.g., UNSC, UNHRC, DISEC, WHO, Crisis Committee"
              value={formData.committeesList || ''}
              onChange={(e) => {
                onChange({ committeesList: e.target.value });
                if (errors.committeesList) setErrors({ ...errors, committeesList: '' });
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-[#fcfdfd] text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white"
            />
            {errors.committeesList && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.committeesList}</span>
              </p>
            )}
          </div>

          {/* 4. Positions held before */}
          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-[#103254]">
                4. What positions have you held before?
              </label>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                REQUIRED
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-2">
              (Delegate, Chair, Vice Chair, Rapporteur, Head Delegate, Secretariat, etc.)
            </p>
            <input
              type="text"
              placeholder="e.g., Delegate of France, Committee Vice-Chair, Delegate of Japan"
              value={formData.positionsList || ''}
              onChange={(e) => {
                onChange({ positionsList: e.target.value });
                if (errors.positionsList) setErrors({ ...errors, positionsList: '' });
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-[#fcfdfd] text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white"
            />
            {errors.positionsList && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.positionsList}</span>
              </p>
            )}
          </div>

          {/* 5. Briefly describe previous MUN experience (Optional) */}
          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-[#103254]">
                5. Briefly describe your previous MUN experience
              </label>
              <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                OPTIONAL
              </span>
            </div>
            <textarea
              rows={2}
              placeholder="Describe any awards won (Best Delegate, Honorable Mention), notable debate topics, or specific interests..."
              value={formData.munExperienceDescription || ''}
              onChange={(e) => onChange({ munExperienceDescription: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-[#fcfdfd] text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:bg-white"
            />
          </div>
        </div>
      )}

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
          <span>Continue to Payment Confirmation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
