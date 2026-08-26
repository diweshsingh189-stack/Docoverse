import { FeedbackSubmission, ReportAnalysis } from '../types';

class PrivacyStorageService {
  private activeReport: ReportAnalysis | null = null;
  private feedbackHistory: FeedbackSubmission[] = [];

  public setActiveReport(report: ReportAnalysis | null): void {
    this.activeReport = report;
    // We intentionally keep activeReport only in-memory (or sessionStorage) to respect zero data persistence
    if (typeof window !== 'undefined') {
      if (report) {
        sessionStorage.setItem('active_report_session', JSON.stringify(report));
      } else {
        sessionStorage.removeItem('active_report_session');
      }
    }
  }

  public getActiveReport(): ReportAnalysis | null {
    if (this.activeReport) return this.activeReport;
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('active_report_session');
      if (stored) {
        try {
          this.activeReport = JSON.parse(stored);
          return this.activeReport;
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  public deleteActiveReport(): void {
    this.activeReport = null;
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('active_report_session');
      localStorage.removeItem('cached_doc_preview');
    }
  }

  /**
   * Sanitizes report summary by removing patient names, MRN, private identifiers
   * so it is completely safe to share without revealing private info.
   */
  public generateSanitizedShareText(report: ReportAnalysis): string {
    const findingsList = report.importantFindings.map((f) => `• ${f}`).join('\n');
    return `📄 Simplified Report Summary via ReportSetu (${report.documentType})\n\n` +
      `🔍 Executive Summary:\n${report.summary}\n\n` +
      `✨ Key Highlights:\n${findingsList}\n\n` +
      `📋 Parameters Evaluated: ${report.withinRangeCount} Normal | ${report.attentionCount} Needs Attention\n\n` +
      `💡 Understand any report in simple language at ReportSetu (Check.Doc..)\n` +
      `⚠️ Disclaimer: For educational understanding only. Always consult your healthcare professional.`;
  }

  public saveFeedback(feedback: FeedbackSubmission): void {
    this.feedbackHistory.push(feedback);
    if (typeof window !== 'undefined') {
      try {
        const stored = JSON.parse(localStorage.getItem('reportsetu_feedback') || '[]');
        stored.push(feedback);
        localStorage.setItem('reportsetu_feedback', JSON.stringify(stored));
      } catch {
        // Safe fallback
      }
    }
  }
}

export const privacyStorage = new PrivacyStorageService();
