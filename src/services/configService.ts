import { AppConfig } from '../types';

export const DEFAULT_CONFIG: AppConfig = {
  conferenceName: 'MILSMUN 2026–2027',
  conferenceDates: '4–6 February 2027',
  conferenceDatesArray: [
    '4 February 2027',
    '5 February 2027',
    '6 February 2027'
  ],
  ticketPrice: 1200, // Placeholder price in EGP
  currency: 'EGP',
  isPricePlaceholder: true, // Prominently noted until admin sets final price
  instaPayAccount: 'milsmun2027@instapay',
  instaPayHolderName: 'MILSMUN Organizing Committee',
  instaPayInstructions: 'Open InstaPay, transfer the registration fee to the official account, take a screenshot of the successful transaction receipt, and upload it in Step 4.',
  isRegistrationOpen: true,
  googleAppsScriptUrl: '',
  backendSecret: 'milsmun-secure-key-2027',
  driveFolderId: '',
  spreadsheetId: '',
};

const STORAGE_KEY = 'milsmun_app_config_v1';

export class ConfigService {
  private static cachedConfig: AppConfig = { ...DEFAULT_CONFIG };

  static async getConfig(): Promise<AppConfig> {
    try {
      const response = await fetch('/api/config');
      if (response.ok) {
        const remoteConfig = await response.json();
        this.cachedConfig = { ...DEFAULT_CONFIG, ...remoteConfig };
        return this.cachedConfig;
      }
    } catch {
      // Fallback to local storage if API is offline
    }

    if (this.cachedConfig) {
      return this.cachedConfig;
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        this.cachedConfig = { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
        return this.cachedConfig;
      }
    } catch {
      // ignore JSON parse errors
    }

    const fallback = { ...DEFAULT_CONFIG };
    this.cachedConfig = fallback;
    return fallback;
  }

  static async saveConfig(updated: Partial<AppConfig>): Promise<AppConfig> {
    const current = await this.getConfig();
    const newConfig: AppConfig = { ...current, ...updated };
    this.cachedConfig = newConfig;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newConfig));
    } catch {
      // ignore
    }

    try {
      await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig),
      });
    } catch {
      // ignore offline errors
    }

    return newConfig;
  }
}
