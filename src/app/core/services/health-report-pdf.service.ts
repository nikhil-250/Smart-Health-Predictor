import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { HealthReport } from '../models/health-report.model';

/** Table column widths (mm) so value column is wide enough for horizontal text. */
const TABLE_TOTAL_WIDTH = 174;
const COL_LABEL_WIDTH = 58;
const COL_VALUE_WIDTH = TABLE_TOTAL_WIDTH - COL_LABEL_WIDTH;

@Injectable({ providedIn: 'root' })
export class HealthReportPdfService {
  private readonly margin = 18;
  private readonly pageW = 210;
  private doc!: jsPDF;
  private y = 20;

  /**
   * Generates a hospital-style health assessment report PDF and triggers download.
   * Layout matches typical clinical reports read by physicians.
   */
  downloadReport(report: HealthReport, patientName?: string | null): void {
    this.doc = new jsPDF({ unit: 'mm', format: 'a4' });
    this.y = 20;
    const reportId = report.id || 'N/A';
    const reportDate = report.createdAt
      ? new Date(report.createdAt.seconds ? report.createdAt.seconds * 1000 : report.createdAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    this.drawHeader(reportId, reportDate);
    this.y += 4;
    this.drawPatientDemographics(report, patientName);
    this.y += 4;
    this.drawVitalSigns(report);
    this.y += 4;
    this.drawSymptoms(report);
    this.y += 4;
    this.drawAssessment(report);
    this.y += 4;
    this.drawRecommendations(report);
    this.y += 4;
    this.drawBiometrics(report);
    this.y += 6;
    this.drawDisclaimer();
    this.drawFooter();

    const filename = `Health_Assessment_Report_${reportId}_${reportDate.replace(/[\s,]/g, '_')}.pdf`;
    this.doc.save(filename);
  }

  private drawHeader(reportId: string, reportDate: string): void {
    this.doc.setFontSize(10);
    this.doc.setTextColor(80, 80, 80);
    this.doc.text('CONFIDENTIAL — HEALTH ASSESSMENT REPORT', this.margin, this.y);
    this.y += 6;
    this.doc.setFontSize(16);
    this.doc.setTextColor(0, 0, 0);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text('Smart Health Predictor', this.margin, this.y);
    this.y += 6;
    this.doc.setFontSize(11);
    this.doc.setFont('helvetica', 'normal');
    this.doc.text(`Report ID: ${reportId}`, this.margin, this.y);
    this.doc.text(`Date of Report: ${reportDate}`, this.pageW - this.margin - 60, this.y);
    this.y += 8;
    this.doc.setDrawColor(0, 0, 0);
    this.doc.setLineWidth(0.3);
    this.doc.line(this.margin, this.y, this.pageW - this.margin, this.y);
    this.y += 6;
  }

  private drawPatientDemographics(report: HealthReport, patientName?: string | null): void {
    this.sectionTitle('1. PATIENT DEMOGRAPHICS');
    const b = report.basicInfo;
    const rows = [
      ['Patient / Reference', patientName || '—'],
      ['Age', `${b?.age ?? '—'} years`],
      ['Gender', (b?.gender ?? '—').toString()],
      ['Height', b?.height ? `${b.height} cm` : '—'],
      ['Weight', b?.weight ? `${b.weight} kg` : '—'],
    ];
    autoTable(this.doc, {
      startY: this.y,
      head: [['Field', 'Value']],
      body: rows,
      tableWidth: TABLE_TOTAL_WIDTH,
      margin: { left: this.margin },
      columnStyles: { 0: { cellWidth: COL_LABEL_WIDTH }, 1: { cellWidth: COL_VALUE_WIDTH, overflow: 'linebreak' } },
      theme: 'grid',
      headStyles: { fillColor: [240, 240, 240], fontStyle: 'bold' },
      styles: { fontSize: 10 },
    });
    this.y = (this.doc as any).lastAutoTable.finalY + 2;
  }

  private drawVitalSigns(report: HealthReport): void {
    this.sectionTitle('2. VITAL SIGNS & LAB PARAMETERS');
    const v = report.vitals || {};
    const rows = [
      ['Blood Pressure (Systolic)', v.bloodPressureSystolic != null ? `${v.bloodPressureSystolic} mmHg` : '—'],
      ['Blood Pressure (Diastolic)', v.bloodPressureDiastolic != null ? `${v.bloodPressureDiastolic} mmHg` : '—'],
      ['Heart Rate', v.heartRate ?? '—'],
      ['Pulse Rate', v.pulseRate ?? '—'],
      ['Blood Sugar', v.bloodSugar != null ? `${v.bloodSugar} mg/dL` : '—'],
      ['Cholesterol', v.cholesterol != null ? `${v.cholesterol} mg/dL` : '—'],
    ];
    autoTable(this.doc, {
      startY: this.y,
      head: [['Parameter', 'Value']],
      body: rows,
      tableWidth: TABLE_TOTAL_WIDTH,
      margin: { left: this.margin },
      columnStyles: { 0: { cellWidth: COL_LABEL_WIDTH }, 1: { cellWidth: COL_VALUE_WIDTH, overflow: 'linebreak' } },
      theme: 'grid',
      headStyles: { fillColor: [240, 240, 240], fontStyle: 'bold' },
      styles: { fontSize: 10 },
    });
    this.y = (this.doc as any).lastAutoTable.finalY + 2;
  }

  private drawSymptoms(report: HealthReport): void {
    this.sectionTitle('3. REPORTED SYMPTOMS');
    if (report.symptoms?.length) {
      this.doc.setFontSize(10);
      this.doc.setFont('helvetica', 'normal');
      this.doc.text(report.symptoms.join(', ') || 'None reported.', this.margin, this.y);
      this.y += 8;
    } else {
      this.doc.setFontSize(10);
      this.doc.text('None reported.', this.margin, this.y);
      this.y += 8;
    }
  }

  private drawAssessment(report: HealthReport): void {
    this.sectionTitle('4. CLINICAL ASSESSMENT / IMPRESSION');
    const p = report.prediction;
    if (!p) {
      this.doc.setFontSize(10);
      this.doc.text('No assessment available.', this.margin, this.y);
      this.y += 8;
      return;
    }
    const riskLevel = (p.riskLevel || 'low').toUpperCase();
    const rows = [
      ['Condition / Suspected Finding', p.diseaseName || '—'],
      ['Risk Level', riskLevel],
      ['Probability (Model Estimate)', `${p.probability ?? 0}%`],
      ['Clinical Note', (p.description || '—').substring(0, 200) + (p.description && p.description.length > 200 ? '…' : '')],
      ['Recommended Specialist', p.recommendedDoctor || '—'],
    ];
    autoTable(this.doc, {
      startY: this.y,
      head: [['Item', 'Details']],
      body: rows,
      tableWidth: TABLE_TOTAL_WIDTH,
      margin: { left: this.margin },
      columnStyles: { 0: { cellWidth: COL_LABEL_WIDTH }, 1: { cellWidth: COL_VALUE_WIDTH, overflow: 'linebreak' } },
      headStyles: { fillColor: [240, 240, 240], fontStyle: 'bold' },
      styles: { fontSize: 10 },
      theme: 'grid',
    });
    this.y = (this.doc as any).lastAutoTable.finalY + 2;
  }

  private drawRecommendations(report: HealthReport): void {
    this.sectionTitle('5. RECOMMENDATIONS & PREVENTION');
    const p = report.prediction;
    this.doc.setFontSize(10);
    this.doc.setFont('helvetica', 'normal');
    if (p?.recommendedDoctor) {
      this.doc.text(`Consultation: ${p.recommendedDoctor}`, this.margin, this.y);
      this.y += 6;
    }
    if (p?.preventionTips?.length) {
      p.preventionTips.forEach((tip) => {
        const lines = this.doc.splitTextToSize('• ' + tip, this.pageW - 2 * this.margin);
        this.doc.text(lines, this.margin, this.y);
        this.y += lines.length * 5 + 2;
      });
    }
    if (!p?.recommendedDoctor && !p?.preventionTips?.length) {
      this.doc.text('Follow standard preventive care guidelines. Consult your physician for personalized advice.', this.margin, this.y);
      this.y += 8;
    }
    this.y += 4;
  }

  private drawBiometrics(report: HealthReport): void {
    this.sectionTitle('6. BIOMETRICS SUMMARY');
    this.doc.setFontSize(10);
    const parts = [];
    if (report.bmi != null) parts.push(`BMI: ${report.bmi}`);
    if (report.wellnessScore != null) parts.push(`Wellness Score: ${report.wellnessScore}/100`);
    this.doc.text(parts.length ? parts.join('  |  ') : '—', this.margin, this.y);
    this.y += 8;
  }

  private drawDisclaimer(): void {
    this.doc.setFontSize(8);
    this.doc.setTextColor(100, 100, 100);
    const disclaimer =
      'This report is generated by an automated health assessment tool for educational and screening purposes only. ' +
      'It is not a substitute for professional medical diagnosis, treatment, or advice. Always consult a qualified healthcare provider.';
    const lines = this.doc.splitTextToSize(disclaimer, this.pageW - 2 * this.margin);
    this.doc.text(lines, this.margin, this.y);
    this.y += lines.length * 4 + 4;
    this.doc.setTextColor(0, 0, 0);
  }

  private drawFooter(): void {
    const pageCount = (this.doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      this.doc.setPage(i);
      this.doc.setFontSize(8);
      this.doc.setTextColor(120, 120, 120);
      this.doc.text(
        `Page ${i} of ${pageCount} — Generated by Smart Health Predictor`,
        this.pageW / 2,
        this.doc.internal.pageSize.height - 10,
        { align: 'center' }
      );
    }
  }

  private sectionTitle(title: string): void {
    if (this.y > 260) {
      this.doc.addPage();
      this.y = 20;
    }
    this.doc.setFontSize(11);
    this.doc.setFont('helvetica', 'bold');
    this.doc.setTextColor(0, 0, 0);
    this.doc.text(title, this.margin, this.y);
    this.y += 6;
  }
}
