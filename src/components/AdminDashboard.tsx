import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Settings,
  Users,
  Code2,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  Search,
  Eye,
  Sliders,
  DollarSign,
  CloudUpload,
  Radio,
} from 'lucide-react';
import { AppConfig, RegistrationRecord } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  config: AppConfig;
  onUpdateConfig: (updated: Partial<AppConfig>) => Promise<void>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'submissions' | 'config' | 'gas'>('submissions');
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [loadingRegistrations, setLoadingRegistrations] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState<string | null>(null);

  // Editable config state
  const [editableConfig, setEditableConfig] = useState<AppConfig>({ ...config });
  const [savingConfig, setSavingConfig] = useState(false);
  const [configSuccessMsg, setConfigSuccessMsg] = useState('');

  // GAS test state
  const [testingGas, setTestingGas] = useState(false);
  const [gasTestResult, setGasTestResult] = useState<any | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setEditableConfig({ ...config });
  }, [config]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    // Default password is milsmun2027admin (or mismun2027admin)
    if (password === 'milsmun2027admin' || password === 'mismun2027admin') {
      setIsAuthenticated(true);
      fetchSubmissions(password);
    } else {
      setAuthError('Invalid administrator password. (Default is milsmun2027admin)');
    }
  };

  const fetchSubmissions = async (adminToken: string) => {
    setLoadingRegistrations(true);
    try {
      const res = await fetch('/api/admin', {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      const data = await res.json();
      if (res.ok && data.registrations) {
        setRegistrations(data.registrations);
      }
    } catch (e) {
      console.error('Error fetching submissions:', e);
    } finally {
      setLoadingRegistrations(false);
    }
  };

  const handleStatusChange = async (regId: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer milsmun2027admin',
        },
        body: JSON.stringify({
          action: 'updateStatus',
          registrationId: regId,
          newStatus,
        }),
      });
      if (res.ok) {
        setRegistrations((prev) =>
          prev.map((r) => (r.id === regId ? { ...r, status: newStatus as any } : r))
        );
      }
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingConfig(true);
    setConfigSuccessMsg('');
    try {
      await onUpdateConfig(editableConfig);
      setConfigSuccessMsg('Configuration updated and applied successfully!');
      setTimeout(() => setConfigSuccessMsg(''), 3000);
    } catch (e: any) {
      alert('Failed to save settings: ' + e.message);
    } finally {
      setSavingConfig(false);
    }
  };

  const handleTestGas = async () => {
    setTestingGas(true);
    setGasTestResult(null);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer mismun2027admin',
        },
        body: JSON.stringify({
          action: 'testGasConnection',
          url: editableConfig.googleAppsScriptUrl,
        }),
      });
      const data = await res.json();
      setGasTestResult(data);
    } catch (e: any) {
      setGasTestResult({ success: false, error: e.message });
    } finally {
      setTestingGas(false);
    }
  };

  const handleCopyGasCode = async () => {
    try {
      const res = await fetch('/google-apps-script/Code.gs');
      let text = '';
      if (res.ok) {
        text = await res.text();
      } else {
        text = `// Please view file /google-apps-script/Code.gs in the repository.`;
      }
      navigator.clipboard.writeText(text);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch (e) {
      // fallback
    }
  };

  const filteredRegistrations = registrations.filter(
    (r) =>
      r.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.schoolName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#123c69] px-6 py-4 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-900/60 flex items-center justify-center text-blue-200">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base">MILSMUN 2026–2027 Administration Portal</h2>
              <p className="text-xs text-blue-200">
                Conference Registry, Settings &amp; Google Apps Script Management
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth Gate */}
        {!isAuthenticated ? (
          <div className="p-8 max-w-md mx-auto text-center my-auto">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 text-[#123c69] flex items-center justify-center mx-auto mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#103254]">Organizer Authentication</h3>
            <p className="text-xs text-slate-500 mt-1 mb-6">
              Enter the administrator credentials to manage conference registrations and Google Workspace integration.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Enter Admin Password (default: milsmun2027admin)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#123c69]"
                />
              </div>

              {authError && (
                <p className="text-xs text-red-600 font-medium">{authError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-sm text-white bg-[#123c69] hover:bg-[#184d84] transition-all shadow-sm"
              >
                Access Portal
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Tabs Nav */}
            <div className="flex border-b border-slate-200 bg-slate-50 px-6 shrink-0 gap-2">
              <button
                onClick={() => setActiveTab('submissions')}
                className={`py-3 px-4 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition-all ${
                  activeTab === 'submissions'
                    ? 'border-[#123c69] text-[#123c69] bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Delegate Submissions ({registrations.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('config')}
                className={`py-3 px-4 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition-all ${
                  activeTab === 'config'
                    ? 'border-[#123c69] text-[#123c69] bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Conference & Payment Settings</span>
              </button>

              <button
                onClick={() => setActiveTab('gas')}
                className={`py-3 px-4 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition-all ${
                  activeTab === 'gas'
                    ? 'border-[#123c69] text-[#123c69] bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Code2 className="w-4 h-4" />
                <span>Google Apps Script & Vercel Sync</span>
              </button>
            </div>

            {/* Tab 1: Submissions */}
            {activeTab === 'submissions' && (
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search by name, ID, email, school..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#123c69]"
                    />
                  </div>

                  <button
                    onClick={() => fetchSubmissions('mismun2027admin')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingRegistrations ? 'animate-spin' : ''}`} />
                    <span>Refresh Data</span>
                  </button>
                </div>

                {filteredRegistrations.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
                    <Users className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-slate-600">No delegate registrations found</p>
                    <p className="text-xs text-slate-400 mt-1">
                      New registrations submitted via the website will appear here and in Google Sheets automatically.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#f5f9fc] border-b border-slate-200 text-[#103254]">
                        <tr>
                          <th className="p-3 font-bold">Reg ID</th>
                          <th className="p-3 font-bold">Delegate Name</th>
                          <th className="p-3 font-bold">Contact</th>
                          <th className="p-3 font-bold">Grade & School</th>
                          <th className="p-3 font-bold">Experience</th>
                          <th className="p-3 font-bold">Receipt</th>
                          <th className="p-3 font-bold">Status</th>
                          <th className="p-3 font-bold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredRegistrations.map((r) => (
                          <tr key={r.id} className="hover:bg-slate-50/80">
                            <td className="p-3 font-mono font-bold text-blue-900">{r.id}</td>
                            <td className="p-3 font-semibold text-slate-800">{r.fullName}</td>
                            <td className="p-3 text-slate-600">
                              <div>{r.email}</div>
                              <div className="text-[11px] text-slate-400 font-mono">{r.phoneNumber}</div>
                            </td>
                            <td className="p-3 text-slate-700">
                              <span className="font-semibold">{r.gradeLevel}</span>
                              <div className="text-[11px] text-slate-500 truncate max-w-[150px]">{r.schoolName}</div>
                            </td>
                            <td className="p-3 text-slate-600">
                              {r.hasPreviousMun ? (
                                <span className="text-emerald-700 font-semibold">{r.munCount || 'Yes'}</span>
                              ) : (
                                <span className="text-slate-400">First-timer</span>
                              )}
                            </td>
                            <td className="p-3">
                              {r.receiptBase64 ? (
                                <button
                                  onClick={() => setSelectedReceipt(r.receiptBase64 || null)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 text-[11px] font-semibold"
                                >
                                  <Eye className="w-3 h-3" />
                                  <span>View</span>
                                </button>
                              ) : r.receiptDriveLink && r.receiptDriveLink.startsWith('http') ? (
                                <a
                                  href={r.receiptDriveLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 text-[11px] font-semibold"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  <span>Drive</span>
                                </a>
                              ) : (
                                <span className="text-slate-400 text-[11px]">N/A</span>
                              )}
                            </td>
                            <td className="p-3">
                              <span
                                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                  r.status === 'VERIFIED'
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                    : r.status === 'REJECTED'
                                    ? 'bg-red-50 text-red-800 border-red-300'
                                    : 'bg-amber-50 text-amber-800 border-amber-300'
                                }`}
                              >
                                {r.status}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <div className="inline-flex items-center gap-1">
                                {r.status !== 'VERIFIED' && (
                                  <button
                                    onClick={() => handleStatusChange(r.id, 'VERIFIED')}
                                    className="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold transition-all"
                                    title="Mark Payment as Verified"
                                  >
                                    Verify
                                  </button>
                                )}
                                {r.status !== 'REJECTED' && (
                                  <button
                                    onClick={() => handleStatusChange(r.id, 'REJECTED')}
                                    className="px-2 py-1 rounded bg-red-100 hover:bg-red-200 text-red-700 text-[10px] font-bold transition-all"
                                    title="Mark Payment as Invalid/Rejected"
                                  >
                                    Reject
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Conference & Payment Configuration */}
            {activeTab === 'config' && (
              <form onSubmit={handleSaveConfig} className="flex-1 overflow-y-auto p-6 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Conference Details */}
                  <div className="space-y-4 bg-[#fafcfe] p-5 rounded-2xl border border-slate-200">
                    <h4 className="font-bold text-sm text-[#103254] flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-blue-600" />
                      <span>Conference Parameters</span>
                    </h4>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Conference Name
                      </label>
                      <input
                        type="text"
                        value={editableConfig.conferenceName}
                        onChange={(e) =>
                          setEditableConfig({ ...editableConfig, conferenceName: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Conference Dates (Official: 4–6 February 2027)
                      </label>
                      <input
                        type="text"
                        value={editableConfig.conferenceDates}
                        onChange={(e) =>
                          setEditableConfig({ ...editableConfig, conferenceDates: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Registration Availability
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer mt-1">
                        <input
                          type="checkbox"
                          checked={editableConfig.isRegistrationOpen}
                          onChange={(e) =>
                            setEditableConfig({
                              ...editableConfig,
                              isRegistrationOpen: e.target.checked,
                            })
                          }
                          className="w-4 h-4 rounded text-[#123c69]"
                        />
                        <span className="text-xs font-medium text-slate-700">
                          Registration is actively open to delegates
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Payment & InstaPay Details */}
                  <div className="space-y-4 bg-[#fafcfe] p-5 rounded-2xl border border-slate-200">
                    <h4 className="font-bold text-sm text-[#103254] flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-blue-600" />
                      <span>Payment & InstaPay Settings</span>
                    </h4>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Ticket Price (TICKET_PRICE)
                        </label>
                        <input
                          type="number"
                          value={editableConfig.ticketPrice}
                          onChange={(e) =>
                            setEditableConfig({
                              ...editableConfig,
                              ticketPrice: parseFloat(e.target.value) || 0,
                              isPricePlaceholder: false,
                            })
                          }
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-bold text-[#103254]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Currency
                        </label>
                        <input
                          type="text"
                          value={editableConfig.currency}
                          onChange={(e) =>
                            setEditableConfig({ ...editableConfig, currency: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        InstaPay Account / IPA / Phone
                      </label>
                      <input
                        type="text"
                        value={editableConfig.instaPayAccount}
                        onChange={(e) =>
                          setEditableConfig({
                            ...editableConfig,
                            instaPayAccount: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Account Holder Name
                      </label>
                      <input
                        type="text"
                        value={editableConfig.instaPayHolderName}
                        onChange={(e) =>
                          setEditableConfig({
                            ...editableConfig,
                            instaPayHolderName: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Payment Instructions
                      </label>
                      <textarea
                        rows={2}
                        value={editableConfig.instaPayInstructions}
                        onChange={(e) =>
                          setEditableConfig({
                            ...editableConfig,
                            instaPayInstructions: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                      />
                    </div>
                  </div>
                </div>

                {configSuccessMsg && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{configSuccessMsg}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingConfig}
                    className="px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-[#123c69] hover:bg-[#184d84] shadow-sm transition-all"
                  >
                    {savingConfig ? 'Saving...' : 'Save Configuration Changes'}
                  </button>
                </div>
              </form>
            )}

            {/* Tab 3: Google Apps Script & Vercel Sync */}
            {activeTab === 'gas' && (
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="bg-[#f0f6fc] p-5 rounded-2xl border border-blue-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-[#103254]">
                        Google Apps Script Web App Endpoint
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Connect your deployed Google Apps Script URL. All delegate submissions will automatically create rows in your Google Sheet and upload payment screenshots to Google Drive.
                      </p>
                    </div>
                    <button
                      onClick={handleCopyGasCode}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-blue-200 text-xs font-bold text-[#123c69] hover:bg-blue-50 transition-colors shadow-xs"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-700">Code Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Complete Code.gs</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4 flex flex-col sm:flex-row gap-2">
                    <input
                      type="url"
                      placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
                      value={editableConfig.googleAppsScriptUrl}
                      onChange={(e) =>
                        setEditableConfig({
                          ...editableConfig,
                          googleAppsScriptUrl: e.target.value,
                        })
                      }
                      className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 font-mono text-xs text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#123c69]"
                    />
                    <button
                      type="button"
                      onClick={handleTestGas}
                      disabled={testingGas}
                      className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#123c69] hover:bg-[#184d84] transition-all flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <Radio className={`w-3.5 h-3.5 ${testingGas ? 'animate-pulse' : ''}`} />
                      <span>{testingGas ? 'Testing...' : 'Test Connection'}</span>
                    </button>
                  </div>

                  {gasTestResult && (
                    <div
                      className={`mt-4 p-3.5 rounded-xl border text-xs flex items-start gap-2 ${
                        gasTestResult.success
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-red-50 border-red-200 text-red-900'
                      }`}
                    >
                      {gasTestResult.success ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-bold">
                          {gasTestResult.success
                            ? 'Google Apps Script connection verified successfully!'
                            : 'Connection test failed:'}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px]">
                          {gasTestResult.message || gasTestResult.error || JSON.stringify(gasTestResult.response)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Step-by-step Setup Guide */}
                <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
                  <h4 className="font-bold text-sm text-[#103254]">
                    3-Minute Deployment Instructions:
                  </h4>
                  <ol className="list-decimal list-inside space-y-2 text-xs text-slate-600 leading-relaxed">
                    <li>
                      Open <strong>Google Drive</strong> (<a href="https://drive.google.com" target="_blank" rel="noreferrer" className="text-blue-600 underline">drive.google.com</a>) and create or open Google Apps Script.
                    </li>
                    <li>
                      Click the button above: <strong>Copy Complete Code.gs</strong> and paste it into the Apps Script editor.
                    </li>
                    <li>
                      Click <strong>Deploy &gt; New deployment</strong>. Select type <strong>Web app</strong>.
                    </li>
                    <li>
                      Set <em>Execute as:</em> <strong>Me</strong> and <em>Who has access:</em> <strong>Anyone</strong> (CRITICAL).
                    </li>
                    <li>
                      Copy the generated Web App URL and paste it into the field above or in your Vercel Environment Variables as <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-900">GOOGLE_APPS_SCRIPT_URL</code>.
                    </li>
                  </ol>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Selected Receipt Preview Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
          <div className="relative max-w-2xl max-h-[90vh] bg-white rounded-2xl overflow-hidden p-2">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-4 right-4 p-2 bg-black/60 rounded-full text-white hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedReceipt}
              alt="Receipt Preview"
              className="max-h-[80vh] w-auto mx-auto object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
