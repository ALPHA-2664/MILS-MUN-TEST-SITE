import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { AppConfig, DelegateFormData } from '../../types';
import { Step1DateOfBirth } from './Step1DateOfBirth';
import { Step2DelegateInfo } from './Step2DelegateInfo';
import { Step3MunExperience } from './Step3MunExperience';
import { Step4Payment } from './Step4Payment';
import { SuccessView } from '../SuccessView';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AppConfig;
}

const INITIAL_FORM_DATA: DelegateFormData = {
  dateOfBirth: '',
  fullName: '',
  phoneCountryCode: '+20',
  phoneNumber: '',
  email: '',
  emergencyContact: '',
  schoolName: '',
  gradeLevel: '',
  allergies: '',
  hasPreviousMun: null,
  munCount: '',
  conferencesList: '',
  committeesList: '',
  positionsList: '',
  munExperienceDescription: '',
  ticketPrice: 1200,
  paymentMethod: 'InstaPay',
  confirmedAccuracy: false,
};

const STEPS = [
  { step: 1, title: 'Date of Birth', shortTitle: 'Birth Date' },
  { step: 2, title: 'Delegate Information', shortTitle: 'Delegate Info' },
  { step: 3, title: 'MUN Experience', shortTitle: 'Experience' },
  { step: 4, title: 'Payment Confirmation', shortTitle: 'Payment' },
];

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  config,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<DelegateFormData>({
    ...INITIAL_FORM_DATA,
    ticketPrice: config.ticketPrice,
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submissionSuccessData, setSubmissionSuccessData] = useState<any | null>(null);

  if (!isOpen) return null;

  const updateFormData = (fields: Partial<DelegateFormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          ticketPrice: config.ticketPrice,
          currency: config.currency,
          customGasUrl: config.googleAppsScriptUrl,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmissionSuccessData({
          registrationId: result.registrationId,
          fullName: formData.fullName,
          submissionDate: result.submissionDate || new Date().toLocaleString(),
          status: result.status || 'PENDING PAYMENT VERIFICATION',
          email: formData.email,
          schoolName: formData.schoolName,
          gradeLevel: formData.gradeLevel,
          ticketPrice: config.ticketPrice,
          receiptDriveUrl: result.driveFileUrl,
        });
      } else {
        setSubmissionError(result.error || 'Failed to submit registration. Please verify your information and retry.');
      }
    } catch (err: any) {
      console.error('Submission error:', err);
      setSubmissionError('Network or server connection failed. Please ensure your internet is active and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setFormData({ ...INITIAL_FORM_DATA, ticketPrice: config.ticketPrice });
    setCurrentStep(1);
    setSubmissionSuccessData(null);
    setSubmissionError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 md:p-8 animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden my-4 sm:my-8">
        {/* Modal Top Bar */}
        <div className="bg-[#123c69] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white p-0.5">
              <img
                src="/milsmun-logo.jpeg"
                alt="MILSMUN Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div>
              <h2 className="font-bold text-sm sm:text-base leading-tight">
                MILSMUN 2026–2027 Official Delegate Registration
              </h2>
              <p className="text-[11px] text-blue-200">
                Conference Dates: 4–6 February 2027
              </p>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
            title="Close registration"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* If successfully submitted, show the official Success View! */}
        {submissionSuccessData ? (
          <SuccessView
            registrationData={submissionSuccessData}
            onReturnHome={handleResetAndClose}
          />
        ) : (
          <div className="p-4 sm:p-8">
            {/* 4-Step Progress Indicator Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between max-w-2xl mx-auto relative">
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-slate-200 -z-0" />
                <div
                  className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-[#123c69] transition-all duration-300 -z-0"
                  style={{
                    width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%`,
                  }}
                />

                {STEPS.map((s) => {
                  const isCompleted = currentStep > s.step;
                  const isCurrent = currentStep === s.step;

                  return (
                    <div
                      key={s.step}
                      className="flex flex-col items-center relative z-10"
                    >
                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
                          isCompleted
                            ? 'bg-[#123c69] text-white ring-4 ring-blue-100'
                            : isCurrent
                            ? 'bg-[#123c69] text-white ring-4 ring-blue-200 shadow-md'
                            : 'bg-white text-slate-500 border-2 border-slate-300'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-4 h-4 stroke-[3]" />
                        ) : (
                          s.step
                        )}
                      </div>
                      <span
                        className={`text-[11px] sm:text-xs font-semibold mt-2 whitespace-nowrap text-center ${
                          isCurrent
                            ? 'text-[#103254] font-bold'
                            : isCompleted
                            ? 'text-slate-700'
                            : 'text-slate-400'
                        }`}
                      >
                        <span className="hidden sm:inline">{s.title}</span>
                        <span className="sm:hidden">{s.shortTitle}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step Wizard Body */}
            <div>
              {currentStep === 1 && (
                <Step1DateOfBirth
                  dateOfBirth={formData.dateOfBirth}
                  onChange={(val) => updateFormData({ dateOfBirth: val })}
                  onNext={handleNext}
                />
              )}

              {currentStep === 2 && (
                <Step2DelegateInfo
                  formData={{
                    fullName: formData.fullName,
                    phoneCountryCode: formData.phoneCountryCode,
                    phoneNumber: formData.phoneNumber,
                    email: formData.email,
                    emergencyContact: formData.emergencyContact,
                    schoolName: formData.schoolName,
                    gradeLevel: formData.gradeLevel,
                    allergies: formData.allergies,
                  }}
                  onChange={updateFormData}
                  onNext={handleNext}
                  onBack={handleBack}
                />
              )}

              {currentStep === 3 && (
                <Step3MunExperience
                  formData={{
                    hasPreviousMun: formData.hasPreviousMun,
                    munCount: formData.munCount,
                    conferencesList: formData.conferencesList,
                    committeesList: formData.committeesList,
                    positionsList: formData.positionsList,
                    munExperienceDescription: formData.munExperienceDescription,
                  }}
                  onChange={updateFormData}
                  onNext={handleNext}
                  onBack={handleBack}
                />
              )}

              {currentStep === 4 && (
                <Step4Payment
                  config={config}
                  formData={{
                    fullName: formData.fullName,
                    email: formData.email,
                    phoneNumber: formData.phoneCountryCode + formData.phoneNumber,
                    schoolName: formData.schoolName,
                    gradeLevel: formData.gradeLevel,
                    ticketPrice: config.ticketPrice,
                    paymentMethod: formData.paymentMethod,
                    receiptFileName: formData.receiptFileName,
                    receiptFileSize: formData.receiptFileSize,
                    receiptFileType: formData.receiptFileType,
                    receiptBase64: formData.receiptBase64,
                    confirmedAccuracy: formData.confirmedAccuracy,
                  }}
                  onChange={updateFormData}
                  onSubmit={handleFinalSubmit}
                  onBack={handleBack}
                  isSubmitting={isSubmitting}
                  submissionError={submissionError}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
