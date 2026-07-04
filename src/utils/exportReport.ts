import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';

interface ReportData {
  elderName: string;
  reportDate: string;
  adherenceScore: number;
  schedules: any[];
  sideEffects: any[];
}

export const generateAndShareDoctorReport = async (data: ReportData) => {
  // If we are on web, sharing might not be fully supported in the same way,
  // but expo-print will usually open a print dialog on web automatically.
  
  const { elderName, reportDate, adherenceScore, schedules, sideEffects } = data;

  const html = `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 20px; color: #333; }
          h1 { color: #0f766e; border-bottom: 2px solid #0f766e; padding-bottom: 10px; }
          .summary { background: #f1f5f9; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
          .summary-item { font-size: 16px; margin: 5px 0; }
          .bold { font-weight: bold; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 30px; }
          th, td { padding: 10px; border-bottom: 1px solid #cbd5e1; text-align: left; }
          th { background-color: #f8fafc; color: #475569; }
          .status-taken { color: #15803d; font-weight: bold; }
          .status-missed { color: #b91c1c; font-weight: bold; }
          .status-pending { color: #d97706; font-weight: bold; }
          .severity-severe { color: #b91c1c; font-weight: bold; }
          .severity-moderate { color: #c2410c; font-weight: bold; }
          .severity-mild { color: #d97706; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>Medication & Health Report</h1>
        
        <div class="summary">
          <div class="summary-item"><span class="bold">Patient Name:</span> ${elderName}</div>
          <div class="summary-item"><span class="bold">Report Generated:</span> ${reportDate}</div>
          <div class="summary-item"><span class="bold">7-Day Adherence Score:</span> ${adherenceScore}%</div>
        </div>

        <h2>Reported Side Effects (Last 7 Days)</h2>
        ${sideEffects.length === 0 ? '<p>No side effects reported.</p>' : `
          <table>
            <tr>
              <th>Date</th>
              <th>Symptom</th>
              <th>Severity</th>
              <th>Suspected Medication</th>
              <th>Notes</th>
            </tr>
            ${sideEffects.map(se => `
              <tr>
                <td>${new Date(se.reported_at).toLocaleDateString()}</td>
                <td>${se.symptom}</td>
                <td class="severity-${se.severity}">${se.severity.toUpperCase()}</td>
                <td>${se.medication?.name || 'N/A'}</td>
                <td>${se.notes || ''}</td>
              </tr>
            `).join('')}
          </table>
        `}

        <h2>Medication Log (Last 7 Days)</h2>
        ${schedules.length === 0 ? '<p>No medications scheduled.</p>' : `
          <table>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Medication</th>
              <th>Dosage</th>
              <th>Status</th>
            </tr>
            ${schedules.map(sch => `
              <tr>
                <td>${new Date(sch.scheduled_time).toLocaleDateString()}</td>
                <td>${new Date(sch.scheduled_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td>${sch.medication?.name || 'Unknown'}</td>
                <td>${sch.medication?.dosage || ''}</td>
                <td class="status-${sch.status}">${sch.status.toUpperCase()}</td>
              </tr>
            `).join('')}
          </table>
        `}
      </body>
    </html>
  `;

  try {
    const { uri } = await Print.printToFileAsync({
      html,
      base64: false
    });

    if (Platform.OS === 'web') {
      // On web, sharing a local file URI doesn't work the same way.
      // expo-print will usually open a print dialog automatically when using printAsync.
      // But since we used printToFileAsync, let's just trigger printAsync for web.
      await Print.printAsync({ html });
      return;
    }

    const isAvailable = await Sharing.isAvailableAsync();
    if (isAvailable) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: `${elderName}_Medication_Report.pdf`,
        UTI: 'com.adobe.pdf'
      });
    } else {
      console.log('Sharing is not available on this platform');
    }
  } catch (err) {
    console.error('Error generating or sharing report:', err);
    throw err;
  }
};
