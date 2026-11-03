import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, AlertCircle, Info, Sparkles } from 'lucide-react';

interface Step1Props {
  dateOfBirth: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  onNext: () => void;
}

export const Step1DateOfBirth: React.FC<Step1Props> = ({
  dateOfBirth,
  onChange,
  onNext,
}) => {
  // Parse existing date into day, month, year
  const initialParts = dateOfBirth ? dateOfBirth.split('-') : ['', '', ''];
  const [year, setYear] = useState<string>(initialParts[0] || '');
  const [month, setMonth] = useState<string>(initialParts[1] || '');
  const [day, setDay] = useState<string>(initialParts[2] || '');
  const [error, setError] = useState<string>('');

  // Update parent when fields change
  useEffect(() => {
    if (year && month && day) {
      const formattedMonth = month.padStart(2, '0');
      const formattedDay = day.padStart(2, '0');
      const constructed = `${year}-${formattedMonth}-${formattedDay}`;
      onChange(constructed);
    }
  }, [year, month, day, onChange]);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 25 }, (_, i) => currentYear - 10 - i); // Ages ~10 to 35
  const months = [
    { value: '01', label: 'January (01)' },
    { value: '02', label: 'February (02)' },
    { value: '03', label: 'March (03)' },
    { value: '04', label: 'April (04)' },
    { value: '05', label: 'May (05)' },
    { value: '06', label: 'June (06)' },
    { value: '07', label: 'July (07)' },
    { value: '08', label: 'August (08)' },
    { value: '09', label: 'September (09)' },
    { value: '10', label: 'October (10)' },
    { value: '11', label: 'November (11)' },
    { value: '12', label: 'December (12)' },
  ];

  // Days in selected month/year
  const getDaysInMonth = (y: string, m: string) => {
    if (!y || !m) return 31;
    return new Date(parseInt(y, 10), parseInt(m, 10), 0).getDate();
  };

  const daysCount = getDaysInMonth(year, month);
  const days = Array.from({ length: daysCount }, (_, i) => String(i + 1).padStart(2, '0'));

  const handleNativeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange(val);
    if (val) {
      const [y, m, d] = val.split('-');
      setYear(y);
      setMonth(m);
      setDay(d);
      setError('');
    }
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateOfBirth) {
      setError('Please select your complete date of birth to continue.');
      return;
    }

    const selectedDate = new Date(dateOfBirth);
    const today = new Date();

    if (isNaN(selectedDate.getTime())) {
      setError('Please enter a valid calendar date.');
      return;
    }

    if (selectedDate > today) {
      setError('Date of birth cannot be a future date.');
      return;
    }

    // Age validation check
    const ageDiff = today.getFullYear() - selectedDate.getFullYear();
    if (ageDiff < 10) {
      setError('Delegates must be at least 10 years old (Grade 7+) to participate in MILSMUN.');
      return;
    }
    if (ageDiff > 25) {
      setError('Please verify the entered birth year for high school / middle school MUN eligibility.');
      return;
    }

    setError('');
    onNext();
  };

  return (
    <form onSubmit={handleContinue} className="space-y-6">
      {/* Question Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
            1
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/60">
              REQUIRED
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#103254] mt-1">
              What is your date of birth?
            </h2>
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-2 ml-11">
          Select your date of birth using day, month, and year. This is required to determine committee eligibility and age group brackets.
        </p>

        {/* Structured Date Selector */}
        <div className="mt-6 pt-6 border-t border-slate-100">
          <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
            Select Day, Month, and Year
          </label>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {/* Day */}
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Day
              </label>
              <select
                value={day}
                onChange={(e) => {
                  setDay(e.target.value);
                  setError('');
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:border-transparent transition-all shadow-xs"
              >
                <option value="">Day</option>
                {days.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Month */}
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Month
              </label>
              <select
                value={month}
                onChange={(e) => {
                  setMonth(e.target.value);
                  setError('');
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:border-transparent transition-all shadow-xs"
              >
                <option value="">Month</option>
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Year */}
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Year
              </label>
              <select
                value={year}
                onChange={(e) => {
                  setYear(e.target.value);
                  setError('');
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69] focus:border-transparent transition-all shadow-xs"
              >
                <option value="">Year</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Native Calendar Picker Option */}
          <div className="mt-4 pt-3 flex items-center justify-between">
            <span className="text-xs text-slate-500 flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-blue-600" />
              <span>Or use standard calendar:</span>
            </span>
            <input
              type="date"
              max={new Date().toISOString().split('T')[0]}
              value={dateOfBirth}
              onChange={handleNativeChange}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#123c69]"
            />
          </div>

          {/* Formatted Date Confirmation Preview */}
          {dateOfBirth && (
            <div className="mt-4 p-3 rounded-xl bg-blue-50/70 border border-blue-200/60 flex items-center gap-2.5 text-xs text-[#123c69]">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                Selected Date of Birth: <strong>{new Date(dateOfBirth).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</strong>
              </span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs font-medium text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Navigation */}
      <div className="flex items-center justify-end pt-2">
        <button
          type="submit"
          className="px-8 py-3 rounded-xl font-bold text-sm text-white bg-[#123c69] hover:bg-[#194f87] active:scale-98 shadow-sm transition-all flex items-center gap-2"
        >
          <span>Continue to Delegate Information</span>
          <span>→</span>
        </button>
      </div>
    </form>
  );
};
