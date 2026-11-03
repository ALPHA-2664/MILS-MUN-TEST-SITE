import React, { useState } from 'react';
import { X, Search, CheckCircle2, Clock, AlertCircle, Calendar } from 'lucide-react';

interface StatusCheckerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StatusCheckerModal: React.FC<StatusCheckerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [searchId, setSearchId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const cleanId = searchId.trim();
      const res = await fetch(`/api/status/${encodeURIComponent(cleanId)}`);
      const data = await res.json();

      if (res.ok && data.found) {
        setResult(data);
      } else {
        setError(data.message || 'No registration record found for this ID. Please double check the ID format (e.g., MILSMUN-2027-123456).');
      }
    } catch (err: any) {
      setError('Failed to reach server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden">
        {/* Header */}
        <div className="bg-[#123c69] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Search className="w-5 h-5 text-blue-200" />
            <h2 className="font-bold text-base">Check Registration Status</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-xs text-slate-600 mb-4">
            Enter your unique MILSMUN Registration ID provided at the time of submission to check payment review and delegation status.
          </p>

          <form onSubmit={handleSearch} className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g., MILSMUN-2027-123456"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value.toUpperCase())}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 font-mono text-sm uppercase text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#123c69]"
              />
              <button
                type="submit"
                disabled={loading || !searchId.trim()}
                className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#123c69] hover:bg-[#194f87] disabled:opacity-50 transition-all shadow-xs"
              >
                {loading ? 'Searching...' : 'Lookup'}
              </button>
            </div>
          </form>

          {/* Results */}
          {error && (
            <div className="mt-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="mt-5 p-5 rounded-2xl bg-[#f7fafe] border border-blue-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Registration Record
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    result.status === 'VERIFIED'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : result.status === 'REJECTED'
                      ? 'bg-red-50 text-red-800 border-red-300'
                      : 'bg-amber-50 text-amber-800 border-amber-300'
                  }`}
                >
                  {result.status}
                </span>
              </div>

              <div>
                <p className="text-sm font-bold text-[#103254]">{result.fullName}</p>
                <p className="text-xs font-mono text-slate-500">{result.registrationId}</p>
              </div>

              <div className="pt-2 border-t border-blue-100 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  <span>4–6 February 2027</span>
                </span>
                <span>Submitted: {new Date(result.submissionDate).toLocaleDateString()}</span>
              </div>

              <div className="pt-2 text-xs text-slate-500 italic">
                {result.status === 'VERIFIED' ? (
                  <span className="text-emerald-700 font-medium">
                    Payment verified! You will receive your committee guide and country assignment via email.
                  </span>
                ) : (
                  <span>
                    Your payment screenshot is under review by the finance committee. Once verified against bank records, this badge will update to VERIFIED.
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
