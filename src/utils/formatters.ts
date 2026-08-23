// Formatting and Export utilities for SM Digital Studio BI Dashboard

export function formatIndianCurrency(amount: number, compact: boolean = false): string {
  if (compact) {
    if (amount >= 10000000) {
      const cr = amount / 10000000;
      return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)}Cr`;
    } else if (amount >= 100000) {
      const lakhs = amount / 100000;
      return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)}L`;
    } else if (amount >= 1000) {
      const k = amount / 1000;
      return `₹${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}k`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  // Full Indian number formatting (e.g., ₹24,80,000)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-IN').format(value);
}

export function formatPercentage(value: number, includeSign: boolean = true): string {
  const sign = includeSign && value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

/**
 * Native CSV exporter
 */
export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string,
  headers?: { key: keyof T; label: string }[]
): void {
  if (!data || !data.length) {
    console.warn('No data to export');
    return;
  }

  const columnHeaders = headers || Object.keys(data[0]).map((key) => ({ key: key as keyof T, label: key }));
  const csvRows: string[] = [];

  // Header row
  csvRows.push(columnHeaders.map((col) => `"${col.label.replace(/"/g, '""')}"`).join(','));

  // Data rows
  for (const row of data) {
    const values = columnHeaders.map((col) => {
      const val = row[col.key];
      if (val === null || val === undefined) {
        return '""';
      }
      if (typeof val === 'object') {
        return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
      }
      return `"${String(val).replace(/"/g, '""')}"`;
    });
    csvRows.push(values.join(','));
  }

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(csvRows.join('\n'));
  const link = document.createElement('a');
  link.setAttribute('href', csvContent);
  link.setAttribute('download', `${filename.replace(/\.csv$/, '')}_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Native Excel (.xls) Spreadsheet exporter compatible with MS Excel, Numbers, and Google Sheets
 */
export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  filename: string,
  headers?: { key: keyof T; label: string }[]
): void {
  if (!data || !data.length) {
    console.warn('No data to export');
    return;
  }

  const columnHeaders = headers || Object.keys(data[0]).map((key) => ({ key: key as keyof T, label: key }));

  let tableHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Report Sheet</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->
      <meta http-equiv="content-type" content="text/plain; charset=UTF-8"/>
      <style>
        th { background-color: #4F46E5; color: #FFFFFF; font-weight: bold; font-family: Arial; font-size: 11pt; }
        td { font-family: Arial; font-size: 10pt; mso-number-format:"\\@"; }
      </style>
    </head>
    <body>
      <table border="1">
        <thead>
          <tr>
            ${columnHeaders.map((col) => `<th>${col.label}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${data
            .map(
              (row) => `
            <tr>
              ${columnHeaders
                .map((col) => {
                  const val = row[col.key];
                  return `<td>${val !== null && val !== undefined ? String(val) : ''}</td>`;
                })
                .join('')}
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </body>
    </html>
  `;

  const blob = new Blob([tableHtml], { type: 'application/vnd.ms-excel;charset=utf-8' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename.replace(/\.xls$/, '')}_${new Date().toISOString().split('T')[0]}.xls`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Print & Boardroom PDF Trigger
 */
export function triggerPrintPDF(): void {
  window.print();
}
