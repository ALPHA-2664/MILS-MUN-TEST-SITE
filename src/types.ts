export type GradeLevel = 'Grade 7' | 'Grade 8' | 'Grade 9' | 'Grade 10' | 'Grade 11' | 'Grade 12';

export interface DelegateFormData {
  // Step 1: Date of Birth
  dateOfBirth: string; // YYYY-MM-DD

  // Step 2: Delegate Information
  fullName: string;
  phoneCountryCode: string;
  phoneNumber: string;
  email: string;
  emergencyContact: string;
  schoolName: string;
  gradeLevel: GradeLevel | '';
  allergies: string;

  // Step 3: MUN Experience
  hasPreviousMun: boolean | null;
  munCount?: string;
  conferencesList?: string;
  committeesList?: string;
  positionsList?: string;
  munExperienceDescription?: string;

  // Step 4: Payment & Confirmation
  ticketPrice: number;
  paymentMethod: string;
  receiptFileName?: string;
  receiptFileSize?: number;
  receiptFileType?: string;
  receiptBase64?: string; // Data URL or base64
  confirmedAccuracy: boolean;
}

export type RegistrationStatus = 'PENDING PAYMENT VERIFICATION' | 'VERIFIED' | 'REJECTED' | 'WAITLISTED';

export interface RegistrationRecord {
  id: string; // e.g. MILSMUN-2027-104928
  submissionDate: string; // ISO string
  dateOfBirth: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  emergencyContact: string;
  schoolName: string;
  gradeLevel: string;
  allergies: string;
  hasPreviousMun: boolean;
  munCount: string;
  conferencesList: string;
  committeesList: string;
  positionsList: string;
  munExperienceDescription: string;
  ticketPrice: number;
  paymentMethod: string;
  receiptDriveLink: string;
  receiptBase64?: string;
  receiptBase64Preview?: string;
  status: RegistrationStatus;
  notes?: string;
}

export interface AppConfig {
  conferenceName: string;
  conferenceDates: string;
  conferenceDatesArray: string[];
  ticketPrice: number;
  currency: string;
  isPricePlaceholder: boolean;
  instaPayAccount: string;
  instaPayHolderName: string;
  instaPayInstructions: string;
  isRegistrationOpen: boolean;
  googleAppsScriptUrl: string;
  backendSecret: string;
  driveFolderId: string;
  spreadsheetId: string;
  adminPasswordHash?: string;
}
