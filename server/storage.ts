import { type LabSettings, type InsertLabSettings, type Report, type InsertReport } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getLabSettings(): Promise<LabSettings | undefined>;
  updateLabSettings(settings: InsertLabSettings): Promise<LabSettings>;
  
  getReports(): Promise<Report[]>;
  getReport(id: string): Promise<Report | undefined>;
  createReport(report: InsertReport): Promise<Report>;
  deleteReport(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private labSettings: LabSettings | undefined;
  private reports: Map<string, Report>;

  constructor() {
    this.reports = new Map();
  }

  async getLabSettings(): Promise<LabSettings | undefined> {
    return this.labSettings;
  }

  async updateLabSettings(insertSettings: InsertLabSettings): Promise<LabSettings> {
    const settings: LabSettings = {
      ...insertSettings,
      id: this.labSettings?.id || randomUUID(),
    };
    this.labSettings = settings;
    return settings;
  }

  async getReports(): Promise<Report[]> {
    return Array.from(this.reports.values()).sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    });
  }

  async getReport(id: string): Promise<Report | undefined> {
    return this.reports.get(id);
  }

  async createReport(insertReport: InsertReport): Promise<Report> {
    const id = randomUUID();
    const report: Report = {
      ...insertReport,
      id,
      createdAt: new Date(),
    };
    this.reports.set(id, report);
    return report;
  }

  async deleteReport(id: string): Promise<void> {
    this.reports.delete(id);
  }
}

export const storage = new MemStorage();
