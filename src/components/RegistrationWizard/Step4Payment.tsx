import React, { useState, useRef } from 'react';
import {
  CreditCard,
  UploadCloud,
  CheckCircle,
  Copy,
  Check,
  AlertCircle,
  ArrowLeft,
  FileText,
  Trash2,
  Lock,
  Loader2,
  Info,
} from 'lucide-react';
import { AppConfig, GradeLevel } from '../../types';

interface Step4Props {
  config: AppConfig;
  formData: {
    fullName: string;
    email: string;
    phoneNumber: string;
    schoolName: string;
    gradeLevel: GradeLevel | '';
    ticketPrice: number;
    paymentMethod: string;
    receiptFileName?: string;
    receiptFileSize?: number;
    receiptFileType?: string;
    receiptBase64?: string;
    confirmedAccuracy: boolean;
  };
  onChange: (fields: Partial<Step4Props['formData']>) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
  submissionError: string | null;
}

export const Step4Payment: React.FC<Step4Props> = ({
  config,
  formData,
  onChange,
  onSubmit,
  onBack,
  isSubmitting,
  submissionError,
}) => {
  const [copied, setCopied] = useState(false);
  const [fileError, setFileError] = useState<string>('');
  const [termsError, setTermsError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_FILE_SIZE_BYTES = 3 * 1024 * 1024; // 3 MB max for Vercel payload limit

  const handleCopyAccount = () => {
    if (config.instaPayAccount) {
      navigator.clipboard.writeText(config.instaPayAccount);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    processFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setFileError('');

    // Validate type: JPG, JPEG, PNG, PDF
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      setFileError('Unsupported file type. Please upload a JPG, PNG, or PDF screenshot.');
      return;
    }

    // Validate size (3 MB max)
    if (file.size > MAX_FILE_SIZE_BYTES) {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      setFileError(`File size (${sizeMb} MB) exceeds the 3 MB limit. Please take a smaller screenshot or compress your image.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      onChange({
        receiptFileName: file.name,
        receiptFileSize: file.size,
        receiptFileType: file.type,
        receiptBase64: base64,
      });
    };
    reader.onerror = () => {
      setFileError('Failed to read file. Please try selecting the file again.');
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveFile = () => {
    onChange({
      receiptFileName: undefined,
      receiptFileSize: undefined,
      receiptFileType: undefined,
      receiptBase64: undefined,
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmitAttempt = (e: React.FormEvent) => {
    e.preventDefault();
    setFileError('');
    setTermsError('');

    if (!formData.receiptBase64) {
      setFileError('Please upload your InstaPay transaction screenshot to proceed.');
      return;
    }

    if (!formData.confirmedAccuracy) {
      setTermsError('You must confirm that your information and uploaded payment proof are accurate.');
      return;
    }

    onSubmit();
  };

  const isPdf = formData.receiptFileType === 'application/pdf';

  return (
    <form onSubmit={handleSubmitAttempt} className="space-y-6">
      {/* Delegate Review Summary Mini-Banner */}
      <div className="bg-[#f0f6fc] rounded-2xl p-4 border border-blue-200/70 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#103254]">Registering Delegate:</span>
          <span className="text-blue-900 font-semibold">{formData.fullName}</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-600">{formData.gradeLevel}</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-600">{formData.schoolName}</span>
        </div>
        <div className="text-slate-500 font-mono text-[11px]">{formData.email}</div>
      </div>

      {/* A. Registration Fee Card */}
      <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              <CreditCard className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                Section A
              </span>
              <h2 className="text-xl font-bold text-[#103254]">
                MILSMUN Registration Fee
              </h2>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#123c69] border border-blue-200">
            Per Delegate
          </span>
        </div>

        <div className="bg-gradient-to-r from-[#f5f9fe] to-white p-5 rounded-xl border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#103254]">
                {config.ticketPrice ? config.ticketPrice.toLocaleString() : '1,200'}
              </span>
              <span className="text-lg font-bold text-[#1f64aa]">
                {config.currency || 'EGP'}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Includes access to all 3 conference days (4–6 February 2027), delegate pack, lunch, credentials & gala.
            </p>
          </div>

          {config.isPricePlaceholder && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Placeholder Fee [Admin can update in settings]</span>
            </div>
          )}
        </div>
      </div>

      {/* B. InstaPay Instructions Card */}
      <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              B
            </span>
            <h3 className="text-lg font-bold text-[#103254]">
              How to Complete Your Payment
            </h3>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
            INSTAPAY
          </span>
        </div>

        {/* 4 Steps Instructions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-blue-100 text-[#123c69] font-bold flex items-center justify-center shrink-0 text-[11px]">
              1
            </span>
            <span>Open your InstaPay application on your phone.</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-blue-100 text-[#123c69] font-bold flex items-center justify-center shrink-0 text-[11px]">
              2
            </span>
            <span>Transfer the displayed registration fee to the official MILSMUN payment account.</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-blue-100 text-[#123c69] font-bold flex items-center justify-center shrink-0 text-[11px]">
              3
            </span>
            <span>Take a screenshot of the successful transaction.</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-blue-100 text-[#123c69] font-bold flex items-center justify-center shrink-0 text-[11px]">
              4
            </span>
            <span>Upload the screenshot below as proof of payment.</span>
          </div>
        </div>

        {/* Official Account Box */}
        <div className="bg-[#f7fafe] rounded-xl p-4 border border-blue-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Official InstaPay Account / IPA / Phone
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-mono text-base sm:text-lg font-bold text-[#103254]">
                  {config.instaPayAccount || 'milsmun2027@instapay'}
                </span>
                <button
                  type="button"
                  onClick={handleCopyAccount}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#123c69] bg-white border border-blue-200 hover:bg-blue-50 transition-colors inline-flex items-center gap-1 shadow-xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-blue-200/80 pt-2 sm:pt-0 sm:pl-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Account Holder Name
              </span>
              <p className="text-sm font-semibold text-[#103254] mt-0.5">
                {config.instaPayHolderName || 'MILSMUN Organizing Committee'}
              </p>
            </div>
          </div>

          {config.instaPayInstructions && (
            <div className="mt-3 pt-3 border-t border-blue-100 text-xs text-slate-600">
              <span className="font-semibold text-slate-700">Note: </span>
              {config.instaPayInstructions}
            </div>
          )}
        </div>
      </div>

      {/* C. Transaction Screenshot Upload */}
      <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#123c69] text-white flex items-center justify-center font-bold text-xs shrink-0">
              C
            </span>
            <label className="text-lg font-bold text-[#103254]">
              Upload Your InstaPay Transaction Screenshot
            </label>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
            MANDATORY
          </span>
        </div>

        <p className="text-xs text-slate-500 ml-11 mb-4 leading-relaxed">
          Please upload a clear screenshot of your successful InstaPay transaction as proof of payment. Supported formats: JPG, JPEG, PNG, PDF (Max 3 MB).
        </p>

        {/* Upload Dropzone or Selected File Preview */}
        {!formData.receiptBase64 ? (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-blue-300 rounded-2xl p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/30 transition-all bg-[#fafcfd]"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="w-12 h-12 rounded-full bg-blue-100 text-[#123c69] flex items-center justify-center mx-auto mb-3">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-[#103254]">
              Click to select or drag and drop your receipt here
            </p>
            <p className="text-xs text-slate-500 mt-1">
              JPG, PNG, or PDF &bull; Maximum file size: 3 MB
            </p>
          </div>
        ) : (
          <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {isPdf ? (
                <div className="w-14 h-14 rounded-lg bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
              ) : (
                <div className="w-14 h-14 rounded-lg overflow-hidden border border-slate-300 bg-white shrink-0">
                  <img
                    src={formData.receiptBase64}
                    alt="Receipt Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="truncate">
                <p className="text-sm font-bold text-[#103254] truncate">
                  {formData.receiptFileName}
                </p>
                <p className="text-xs text-slate-500">
                  {formData.receiptFileSize
                    ? `${(formData.receiptFileSize / 1024).toFixed(1)} KB`
                    : 'Receipt ready for upload'}
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 mt-0.5">
                  <CheckCircle className="w-3 h-3" />
                  <span>Valid screenshot selected</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Change File
              </button>
              <button
                type="button"
                onClick={handleRemoveFile}
                className="px-2.5 py-1.5 rounded-lg border border-red-200 bg-red-50 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors inline-flex items-center gap-1"
                title="Remove file"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        )}

        {fileError && (
          <p className="mt-3 text-xs text-red-600 flex items-center gap-1.5 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{fileError}</span>
          </p>
        )}
      </div>

      {/* D. Final Confirmation Checkbox */}
      <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-xs">
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={formData.confirmedAccuracy}
            onChange={(e) => {
              onChange({ confirmedAccuracy: e.target.checked });
              if (termsError) setTermsError('');
            }}
            className="w-5 h-5 rounded border-slate-300 text-[#123c69] focus:ring-[#123c69] mt-0.5 shrink-0"
          />
          <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            I confirm that all the information I have provided is accurate and that I have uploaded the correct payment transaction proof.
          </span>
        </label>

        {termsError && (
          <p className="mt-2 text-xs text-red-600 flex items-center gap-1.5 font-medium ml-8">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{termsError}</span>
          </p>
        )}

        {submissionError && (
          <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <div>
              <p className="font-bold">Submission failed:</p>
              <p className="mt-0.5">{submissionError}</p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation & Submit CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200/80">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-sm text-slate-600 hover:text-[#123c69] hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-10 py-3.5 rounded-xl font-bold text-base text-white bg-[#123c69] hover:bg-[#184d84] active:scale-98 shadow-md shadow-blue-950/20 disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2.5"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>SUBMITTING REGISTRATION...</span>
            </>
          ) : (
            <>
              <Lock className="w-4 h-4 text-blue-200" />
              <span>SUBMIT REGISTRATION</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
