interface LabSettings {
  id: string;
  labName: string;
  address: string;
  phone: string;
  email?: string;
  registrationNumber?: string;
  logoUrl?: string;
}

interface Report {
  id: string;
  reportType: string;
  patientName: string;
  age: string;
  gender: string;
  sampleId: string;
  collectionDate: string;
  referringDoctor?: string;
  testResults: any;
  createdAt: string;
}

const STORAGE_KEYS = {
  LAB_SETTINGS: 'pathlab_settings',
  REPORTS: 'pathlab_reports',
};

function isStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

function safeJSONParse<T>(data: string | null, fallback: T): T {
  if (!data) return fallback;
  try {
    return JSON.parse(data) as T;
  } catch (error) {
    console.error('Failed to parse localStorage data:', error);
    return fallback;
  }
}

export const clientStorage = {
  getLabSettings(): LabSettings | null {
    if (!isStorageAvailable()) return null;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LAB_SETTINGS);
      return safeJSONParse<LabSettings | null>(data, null);
    } catch (error) {
      console.error('Error reading lab settings:', error);
      return null;
    }
  },

  saveLabSettings(settings: Omit<LabSettings, 'id'>): LabSettings {
    if (!isStorageAvailable()) {
      throw new Error('localStorage is not available');
    }
    const existing = this.getLabSettings();
    const labSettings: LabSettings = {
      ...settings,
      id: existing?.id || crypto.randomUUID(),
    };
    try {
      localStorage.setItem(STORAGE_KEYS.LAB_SETTINGS, JSON.stringify(labSettings));
    } catch (error) {
      console.error('Error saving lab settings:', error);
      throw error;
    }
    return labSettings;
  },

  getReports(): Report[] {
    if (!isStorageAvailable()) return [];
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REPORTS);
      return safeJSONParse<Report[]>(data, []);
    } catch (error) {
      console.error('Error reading reports:', error);
      return [];
    }
  },

  getReport(id: string): Report | null {
    const reports = this.getReports();
    return reports.find(r => r.id === id) || null;
  },

  saveReport(report: Omit<Report, 'id' | 'createdAt'>): Report {
    if (!isStorageAvailable()) {
      throw new Error('localStorage is not available');
    }
    const reports = this.getReports();
    const newReport: Report = {
      ...report,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    reports.push(newReport);
    try {
      localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
    } catch (error) {
      console.error('Error saving report:', error);
      throw error;
    }
    return newReport;
  },

  deleteReport(id: string): void {
    if (!isStorageAvailable()) return;
    const reports = this.getReports();
    const filtered = reports.filter(r => r.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting report:', error);
      throw error;
    }
  },

  getStats() {
    const reports = this.getReports();
    const today = new Date().toDateString();
    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();

    return {
      total: reports.length,
      today: reports.filter(r => new Date(r.createdAt).toDateString() === today).length,
      thisMonth: reports.filter(r => {
        const date = new Date(r.createdAt);
        return date.getMonth() === thisMonth && date.getFullYear() === thisYear;
      }).length,
    };
  },

  clearAllData(): void {
    if (!isStorageAvailable()) return;
    try {
      localStorage.removeItem(STORAGE_KEYS.LAB_SETTINGS);
      localStorage.removeItem(STORAGE_KEYS.REPORTS);
    } catch (error) {
      console.error('Error clearing data:', error);
      throw error;
    }
  }
};
