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

export const clientStorage = {
  getLabSettings(): LabSettings | null {
    const data = localStorage.getItem(STORAGE_KEYS.LAB_SETTINGS);
    return data ? JSON.parse(data) : null;
  },

  saveLabSettings(settings: Omit<LabSettings, 'id'>): LabSettings {
    const existing = this.getLabSettings();
    const labSettings: LabSettings = {
      ...settings,
      id: existing?.id || crypto.randomUUID(),
    };
    localStorage.setItem(STORAGE_KEYS.LAB_SETTINGS, JSON.stringify(labSettings));
    return labSettings;
  },

  getReports(): Report[] {
    const data = localStorage.getItem(STORAGE_KEYS.REPORTS);
    return data ? JSON.parse(data) : [];
  },

  getReport(id: string): Report | null {
    const reports = this.getReports();
    return reports.find(r => r.id === id) || null;
  },

  saveReport(report: Omit<Report, 'id' | 'createdAt'>): Report {
    const reports = this.getReports();
    const newReport: Report = {
      ...report,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    reports.push(newReport);
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
    return newReport;
  },

  deleteReport(id: string): void {
    const reports = this.getReports();
    const filtered = reports.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(filtered));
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
  }
};
